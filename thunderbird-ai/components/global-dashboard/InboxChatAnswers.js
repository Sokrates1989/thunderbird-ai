/** Manages the disclosure, approval and clickable citations for one dashboard answer at a time. */
const InboxChatAnswers = class {
    constructor(chat) {
        this.chat = chat;
        this.active = null;
    }

    get sending() {
        return this.active?.sending === true;
    }

    /** Expose the optional AI action after completed local search has usable evidence. */
    offer(turn, results) {
        const evidence = results.filter(hit => hit.message?.folder?.id
            && (hit.subject || hit.author || hit.excerpt)).slice(0, InboxChatProtocol.MAX_SOURCES);
        if (!evidence.length) {
            return;
        }
        turn.evidence = evidence;
        turn.answerHost.replaceChildren();
        const ask = this.chat.button('inboxChatAskAI');
        ask.addEventListener('click', () => this.prepare(turn));
        turn.answerHost.append(ask);
        return ask;
    }

    /** Open an isolated port to disclose the effective provider before sending any search data. */
    prepare(turn) {
        if (this.chat.run || this.sending || !this.chat.isCurrentTurn(turn)) {
            return;
        }
        this.close();
        const state = { turn, port: null, disclosed: false, sending: false, timer: null };
        this.active = state;
        turn.answerHost.replaceChildren(this.chat.element('p', '', I18n.t('inboxChatProviderLoading')));
        try {
            const port = browser.runtime.connect({ name: InboxChatProtocol.PORT });
            state.port = port;
            state.timer = setTimeout(() => {
                if (this.active === state) {
                    this.fail(state, 'unavailable');
                }
            }, CONFIG.UI.BACKGROUND_INITIALIZATION_WAIT_TIMEOUT_MS);
            port.onMessage.addListener(message => this.receive(state, message));
            port.onDisconnect.addListener(() => {
                if (this.active === state) {
                    this.fail(state, 'unavailable');
                }
            });
        } catch (_error) {
            this.fail(state, 'unavailable');
        }
    }

    receive(state, message) {
        if (this.active !== state || !this.chat.isCurrentTurn(state.turn)) {
            return;
        }
        if (message?.type === 'ready' && !state.disclosed) {
            clearTimeout(state.timer);
            this.disclose(state, message);
        } else if (message?.type === 'answer' && state.sending) {
            this.render(state, message.result);
        } else if (message?.type === 'error') {
            this.fail(state, message.reason);
        }
    }

    /** Display exactly which candidates and data categories the operator can approve. */
    disclose(state, message) {
        if (!Object.hasOwn(CONFIG.AI.PROVIDERS, message.provider)) {
            this.fail(state, 'unavailable');
            return;
        }
        const { turn } = state;
        const label = I18n.t(CONFIG.AI.PROVIDERS[message.provider].labelKey);
        const model = InboxChatProtocol.text(message.model, 100);
        const provider = model ? [label, model].join(' · ') : label;
        const paragraph = this.chat.element('p', '', I18n.t('inboxChatConsent', {
            provider,
            scope: turn.scope,
            count: this.chat.formatCount.format(turn.evidence.length)
        }));
        const list = this.chat.element('ul', 'inbox-chat-consent-list');
        for (const hit of turn.evidence) {
            list.append(this.chat.element('li', '', hit.subject || I18n.t('dashboardNoSubject')));
        }
        const send = this.chat.button('inboxChatSendToAI');
        send.addEventListener('click', () => this.send(state));
        const cancel = this.chat.button('inboxChatKeepLocal');
        cancel.addEventListener('click', () => this.close({ restoreFocus: true }));
        state.disclosed = true;
        turn.answerHost.replaceChildren(paragraph, list, send, cancel);
        this.chat.setStatus(I18n.t('inboxChatReviewTransfer'));
        cancel.focus({ preventScroll: true });
    }

    /** Send only the approved evidence descriptors and the question to the background port. */
    send(state) {
        if (this.active !== state || !state.disclosed || state.sending || this.chat.run) {
            return;
        }
        if (!this.chat.isCurrentTurn(state.turn)) {
            this.close();
            return;
        }
        const { turn } = state;
        state.sending = true;
        const waiting = I18n.t('inboxChatAnswerLoading');
        turn.answerHost.replaceChildren(this.chat.element('p', '', waiting));
        this.chat.setStatus(waiting);
        this.chat.syncControls();
        if (!this.chat.elements.Panel.hidden) {
            this.chat.elements.Stop.focus({ preventScroll: true });
        }
        try {
            state.port.postMessage({
                type: 'answer',
                payload: {
                    question: turn.question,
                    previousQuestion: turn.previousQuestion,
                    sources: turn.evidence.map(hit => ({
                        id: hit.id,
                        accountId: hit.accountId,
                        folderId: hit.message.folder.id,
                        identity: MessageService.messageIdentity(hit.message, hit.accountId),
                        excerpt: hit.excerpt || ''
                    }))
                }
            });
        } catch (_error) {
            this.fail(state, 'unavailable');
        }
    }

    /** Render plain output and put trusted controls on the background-validated references. */
    render(state, result) {
        const { turn } = state;
        const references = result?.citations;
        if (typeof result?.text !== 'string' || !Array.isArray(references) || !references.length
            || references.some(index => !Number.isInteger(index) || !turn.evidence[index])) {
            this.fail(state, 'invalidAnswer');
            return;
        }
        const used = new Set();
        const answer = this.chat.element('p', 'inbox-chat-answer-text');
        let start = 0;
        for (const match of result.text.matchAll(/\[S([1-5])\]/gu)) {
            const index = Number(match[1]) - 1;
            if (references.includes(index)) {
                answer.append(document.createTextNode(result.text.slice(start, match.index)),
                    this.citation(turn, index));
                start = match.index + match[0].length;
                used.add(index);
            }
        }
        answer.append(document.createTextNode(result.text.slice(start)));
        const citations = references.filter(index => !used.has(index))
            .map(index => this.citation(turn, index));
        const follow = this.chat.button('inboxChatFollowUp');
        follow.addEventListener('click', () => this.chat.startFollowUp(turn));
        turn.citedHits = references.map(index => turn.evidence[index]);
        const restoreFocus = document.activeElement === this.chat.elements.Stop;
        this.detach();
        turn.answerHost.replaceChildren(answer, ...citations, follow);
        this.chat.setStatus(I18n.t('inboxChatAnswerReady'));
        if (restoreFocus && !this.chat.elements.Panel.hidden) {
            follow.focus({ preventScroll: true });
        }
    }

    /** Map a citation to the existing local card, without interpreting a model-supplied link. */
    citation(turn, index) {
        const hit = turn.evidence[index];
        const button = this.chat.element('button', 'inbox-chat-citation', String(index + 1));
        button.type = 'button';
        button.setAttribute('aria-label', I18n.t('inboxChatCitation', {
            number: index + 1, subject: hit.subject || I18n.t('dashboardNoSubject')
        }));
        button.addEventListener('click', () => {
            const card = turn.cards.get(hit.id);
            card?.scrollIntoView({ block: 'nearest' });
            card?.focus({ preventScroll: true });
        });
        return button;
    }

    /** Keep local hits available even if a provider times out or returns invalid data. */
    fail(state, reason) {
        const keys = {
            unconfigured: 'inboxChatUnconfigured',
            providerChanged: 'inboxChatProviderChanged',
            noEvidence: 'inboxChatNoEvidence',
            staleEvidence: 'inboxChatStaleEvidence',
            invalidAnswer: 'inboxChatInvalidAnswer'
        };
        const key = Object.hasOwn(keys, reason) ? keys[reason] : 'inboxChatAnswerFailed';
        const restoreFocus = document.activeElement === this.chat.elements.Stop;
        const { turn } = state;
        this.detach();
        const ask = this.offer(turn, turn.evidence);
        const message = I18n.t(key);
        turn.answerHost.prepend(this.chat.element('p', '', message));
        this.chat.setStatus(message);
        if (restoreFocus && !this.chat.elements.Panel.hidden) {
            ask?.focus({ preventScroll: true });
        }
    }

    close({ restoreFocus = false, discard = false } = {}) {
        const turn = this.active?.turn;
        if (!turn) {
            return;
        }
        this.detach();
        if (!discard) {
            const ask = this.offer(turn, turn.evidence);
            if (restoreFocus) {
                ask?.focus({ preventScroll: true });
            }
        }
    }

    /** Disconnecting aborts background provider work and suppresses late replies. */
    detach() {
        const state = this.active;
        this.active = null;
        clearTimeout(state?.timer);
        state?.port?.disconnect();
        this.chat.syncControls();
    }
};

globalThis.InboxChatAnswers = InboxChatAnswers;
