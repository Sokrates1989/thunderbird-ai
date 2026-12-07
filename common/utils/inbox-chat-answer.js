/** Verifies the approved source set and handles a single dashboard answer on each port. */
const InboxChatAnswer = {
    /** A port belongs to the dashboard document and authorizes one request to its disclosed provider. */
    connect(port) {
        if (port.name !== InboxChatProtocol.PORT) {
            return;
        }
        const url = browser.runtime.getURL('global-dashboard.html');
        if (port.sender?.id !== browser.runtime.id
            || (port.sender.frameId != null && port.sender.frameId !== 0)
            || port.sender.url?.split(/[?#]/u, 1)[0] !== url) {
            port.disconnect();
            return;
        }

        const controller = new AbortController();
        const { signal } = controller;
        const post = message => {
            if (!signal.aborted) {
                try {
                    port.postMessage(message);
                } catch (_error) {
                    controller.abort();
                }
            }
        };
        const changed = (changes, area) => {
            if (InboxChatProtocol.providerChanged(changes, area)) {
                post({ type: 'error', reason: 'providerChanged' });
                controller.abort();
            }
        };
        browser.storage.onChanged.addListener(changed);
        port.onDisconnect.addListener(() => {
            controller.abort();
            browser.storage.onChanged.removeListener(changed);
        });

        let disclosed = null;
        let answered = false;
        port.onMessage.addListener(request => {
            if (request?.type !== 'answer' || !disclosed || answered || signal.aborted) {
                return;
            }
            answered = true;
            void this.answer(request.payload, disclosed, signal).then(
                result => post({ type: 'answer', result }),
                error => post({ type: 'error', reason: error?.inboxChatReason || 'unavailable' })
            );
        });
        void this.destination().then(destination => {
            disclosed = destination;
            post({ type: 'ready', provider: destination.configuration.provider, model: destination.model });
        }).catch(error => {
            post({ type: 'error', reason: error?.inboxChatReason || 'unavailable' });
        });
    },

    /** Snapshot the effective destination without exposing its URL or credentials to the dashboard. */
    async destination() {
        const settings = await OpenAIService.getSettings({ migrate: false });
        const { configuration } = settings;
        const preferred = configuration.taskModels?.chat || settings.taskModels?.chat || CONFIG.AI.DEFAULT_MODEL;
        const model = OpenAIService.resolveModel('chat', preferred, configuration);
        if (!AIProviderService.isConfigured(configuration, 'chat') || !model
            || (configuration.authMode !== 'none' && !configuration.apiKey)) {
            throw this.failure('unconfigured');
        }
        return { configuration, model };
    },

    /** Prevent a request prepared for one provider or model from reaching another. */
    async answer(payload, disclosed, signal) {
        const data = await this.prepareInput(payload, signal);
        signal.throwIfAborted();
        const current = await this.destination();
        if (current.model !== disclosed.model
            || JSON.stringify(current.configuration) !== JSON.stringify(disclosed.configuration)) {
            throw this.failure('providerChanged');
        }
        const result = await OpenAIService.request('chat', {
            instructions: OpenAIService.baseInstructions(I18n.t('inboxChatAnswerPrompt')),
            input: data.input
        }, { configuration: disclosed.configuration, preferredModel: disclosed.model, signal });
        signal.throwIfAborted();
        return this.parseAnswer(result.content, data.references);
    },

    /** Rebuild a bounded provider payload from current Thunderbird messages and approved excerpts. */
    async prepareInput(payload, signal) {
        const protocol = InboxChatProtocol;
        const question = protocol.text(payload?.question, protocol.MAX_QUESTION);
        const previousQuestion = protocol.text(payload?.previousQuestion, protocol.MAX_QUESTION);
        const requested = payload?.sources;
        if (!question || !Array.isArray(requested) || !requested.length || requested.length > protocol.MAX_SOURCES
            || new Set(requested.map(source => source?.id)).size !== requested.length) {
            throw this.failure('noEvidence');
        }
        const sources = await Promise.all(requested.map((source, index) => this.readSource(source, index, signal)));
        const input = JSON.stringify({ question, previousQuestion, sources });
        if (input.length > protocol.MAX_INPUT) {
            throw this.failure('noEvidence');
        }
        return { input, references: sources.map(source => source.ref) };
    },

    /** Verify identity and the exact bounded text against the current source before any transfer. */
    async readSource(source, index, signal) {
        if (!Number.isSafeInteger(source?.id) || source.id < 1
            || typeof source.identity !== 'string' || source.identity.length > 2000
            || typeof source.accountId !== 'string' || typeof source.folderId !== 'string'
            || typeof source.excerpt !== 'string' || source.excerpt.length > InboxChatProtocol.MAX_EXCERPT) {
            throw this.failure('noEvidence');
        }
        const header = await this.readHeader(source, signal);
        const protocol = InboxChatProtocol;
        const excerpt = protocol.text(source.excerpt, protocol.MAX_EXCERPT);
        if (excerpt) {
            const passage = excerpt.replace(/^…|…$/gu, '').trim();
            const body = await this.readBody(source.id, signal);
            if (!passage || !body.includes(passage)) {
                throw this.failure('staleEvidence');
            }
            await this.readHeader(source, signal);
        }
        const date = header.date == null ? null : new Date(header.date);
        const subject = protocol.text(header.subject, protocol.MAX_SUBJECT);
        const sender = protocol.text(header.author, protocol.MAX_SENDER);
        if (!subject && !sender && !excerpt) {
            throw this.failure('noEvidence');
        }
        return {
            ref: 'S' + (index + 1), subject, sender,
            date: date && Number.isFinite(date.getTime()) ? date.toISOString() : '',
            excerpt
        };
    },

    /** Bound mailbox reads even if Thunderbird cannot load one of the selected messages. */
    async readHeader(source, signal) {
        signal.throwIfAborted();
        const header = await this.mailRead(() => browser.messages.get(source.id), signal);
        if (!header || header.folder?.accountId !== source.accountId || header.folder?.id !== source.folderId
            || MessageService.messageIdentity(header, source.accountId) !== source.identity) {
            throw this.failure('staleEvidence');
        }
        return header;
    },

    async readBody(id, signal) {
        const body = await this.mailRead(() => MessageService.getMessageContent(id), signal);
        return InboxChatProtocol.text(body, Number.MAX_SAFE_INTEGER);
    },

    async mailRead(operation, signal) {
        signal.throwIfAborted();
        try {
            const result = await RetryService.withTimeout(operation, { timeoutMs: 15000 });
            signal.throwIfAborted();
            return result;
        } catch (_error) {
            throw this.failure('staleEvidence');
        }
    },

    /** Accept plain answer text and citations that map to this request's exact source positions. */
    parseAnswer(content, references) {
        let value;
        try {
            if (typeof content !== 'string' || content.length > 24000) {
                throw this.failure('invalidAnswer');
            }
            value = JSON.parse(content.trim().replace(/^```(?:json)?\s*|\s*```$/giu, ''));
        } catch (_error) {
            throw this.failure('invalidAnswer');
        }
        if (typeof value?.answer !== 'string' || !value.answer.trim() || value.answer.length > InboxChatProtocol.MAX_ANSWER
            || !Array.isArray(value.citations) || !value.citations.length || value.citations.length > references.length
            || value.citations.some(ref => !references.includes(ref))) {
            throw this.failure('invalidAnswer');
        }
        const inline = [...value.answer.matchAll(/\[(S\d+)\]/gu)];
        if (inline.some(([, ref]) => !value.citations.includes(ref))) {
            throw this.failure('invalidAnswer');
        }
        return {
            text: value.answer.trim(),
            citations: [...new Set(value.citations)].map(ref => references.indexOf(ref))
        };
    },

    failure(reason) {
        return Object.assign(new Error(reason), { inboxChatReason: reason });
    }
};

globalThis.InboxChatAnswer = InboxChatAnswer;
