/**
 * Ranks inbox headers and readable body text on demand. Only bounded excerpts
 * leave this module, and all reads go through Thunderbird's mailbox APIs.
 */
const InboxSearchService = {
    BODY_CONCURRENCY: 4,
    RESULT_LIMIT: 40,
    PAGE_SIZE: 8,
    EXCERPT_LENGTH: 240,
    STOP_WORDS: new Set((
        'a about an are can could did do does e-mail e-mails email emails find for from has have i in is mail mails ' +
        'me mention mentions of on please reference search show tell than that the there this to was were what ' +
        'where which who with you ' +
        'aus bitte das dem den der die diese dieser ein eine einem einen einer email emails finde finden ' +
        'gibt ich im in ist kann mail mails mir mit nach nachricht nachrichten referenz steht über um und von war ' +
        'was welche welcher welchem welchen wer wird wo wurde zu zum zur zeig zeige information informationen'
    ).split(' ')),

    /** Normalize casing, Unicode composition and whitespace while preserving identifiers. */
    normalize(text) {
        return String(text ?? '').normalize('NFC').toLowerCase().replace(/\s+/gu, ' ').trim();
    },

    /** Keep quoted text as a phrase and ignore common question words in the remaining text. */
    prepare(question) {
        const normalized = this.normalize(question);
        const phrases = [...normalized.matchAll(/"([^"]+)"|„([^“]+)“|“([^”]+)”|«([^»]+)»/gu)]
            .map(match => (match[1] || match[2] || match[3] || match[4]).trim())
            .filter(Boolean);
        const words = normalized.replace(/"[^"]+"|„[^“]+“|“[^”]+”|«[^»]+»/gu, ' ')
            .match(/[\p{L}\p{N}]+(?:[-_@./,][\p{L}\p{N}]+)*/gu) || [];
        const terms = [...new Set(words.filter(word => !this.STOP_WORDS.has(word)))];
        const fallback = words.length && !phrases.length && !terms.length ? words : [];
        const compile = term => {
            const escaped = term.replace(/[.*+?^\$\{\}()|[\]\\]/gu, '\\$&');
            return new RegExp('(?<![\\p{L}\\p{N}])' + escaped + '(?![\\p{L}\\p{N}])', 'u');
        };
        return {
            phrases: phrases.slice(0, 8).map(compile),
            terms: [...new Set([...terms, ...fallback])].slice(0, 24).map(compile),
            identifiers: terms.filter(word => /[\d@]/u.test(word)).slice(0, 24).map(compile)
        };
    },

    /** Compare literal matches and retain the leading body match for its excerpt. */
    match(patterns, text) {
        let count = 0;
        let first = -1;
        for (const pattern of patterns) {
            const index = text.search(pattern);
            if (index >= 0) {
                count += 1;
                first = first < 0 ? index : Math.min(first, index);
            }
        }
        return { count, first };
    },

    /** Read candidates for a fixed scope independently of display sorting and limits. */
    async candidates({ scope, filters, selectedIds, aiResults, signal }) {
        if (scope === 'selection' && !selectedIds.size) {
            return { messages: [], failedAccounts: 0 };
        }
        const accounts = await GlobalMailService.listByAccount({
            includeRead: scope !== 'filters' || filters.includeRead,
            signal
        });
        const failedAccounts = accounts.filter(account => account.failed).length;
        let eligible = accounts;
        if (scope === 'filters') {
            const snapshot = accounts.map(account => ({
                ...account,
                messages: account.messages.map(message => ({ ...message }))
            }));
            DashboardAIService.attachResults(snapshot, aiResults);
            eligible = GlobalMailViewService.filterAccounts(snapshot, filters);
        }
        const messages = eligible.flatMap(account => account.messages
            .filter(message => scope !== 'selection' || selectedIds.has(message.id))
            .map(message => ({ message, account })));
        return { messages, failedAccounts };
    },

    /** Scan full readable bodies with bounded concurrency and publish provisional coverage. */
    async search(options) {
        const { question, onProgress, signal } = options;
        const query = {
            ...this.prepare(question),
            formatDate: new Intl.DateTimeFormat(I18n.getLanguage())
        };
        const results = [];
        const coverage = { total: 0, checked: 0, unavailable: 0, failedAccounts: 0, matches: 0, hinted: 0 };
        const snapshot = () => ({ ...coverage, results: results.slice() });
        if (!query.phrases.length && !query.terms.length) {
            return { ...snapshot(), emptyQuery: true };
        }
        const { messages, failedAccounts } = await this.candidates(options);
        const ordered = await this.prioritize(messages, options.aiResults, query);
        signal.throwIfAborted();
        coverage.total = messages.length;
        coverage.failedAccounts = failedAccounts;
        coverage.hinted = ordered.filter(candidate => candidate.hasHint).length;
        onProgress(snapshot());

        let next = 0;
        const worker = async () => {
            while (!signal.aborted && next < messages.length) {
                const { message, account, hint, hintMatches } = ordered[next++];
                const { body, timedOut } = await this.readBody(message, account, signal);
                if (signal.aborted) {
                    return;
                }
                coverage.checked += 1;
                if (!body) {
                    coverage.unavailable += 1;
                }
                const hit = this.rank(query, message, account, body, hint, hintMatches);
                if (hit) {
                    coverage.matches += 1;
                    this.keepResult(results, hit);
                }
                if (coverage.checked % 20 === 0 || (hit && results[0] === hit)) {
                    onProgress(snapshot());
                }
                if (timedOut) {
                    return;
                }
            }
        };
        await Promise.all(Array.from({ length: Math.min(this.BODY_CONCURRENCY, messages.length) }, worker));
        return { ...snapshot(), stopped: signal.aborted };
    },

    /** Start with promising cached candidates while retaining the complete scope for body search. */
    async prioritize(messages, aiResults, query) {
        const summaries = await globalThis.SingleMailSessionService?.loadSearchSummaries()
            .catch(() => null);
        const ordered = messages.map(candidate => {
            const { message, account } = candidate;
            const key = DashboardAIService.messageKey(account, message);
            const record = aiResults?.[key];
            const hint = record?.searchHint ? DashboardSearchHints.normalize(record.searchHint) : null;
            const summary = summaries?.get(String(message.id));
            const previousTopic = summary?.identity === key && summary.folderId === message.folder?.id
                ? summary.topic : '';
            const text = this.normalize([hint?.topic, ...(hint?.keywords || [])].filter(Boolean).join(' '));
            const patterns = [...query.phrases, ...query.terms];
            const hintMatches = text ? this.match(patterns, text).count : 0;
            const summaryMatches = previousTopic ? this.match(patterns, this.normalize(previousTopic)).count : 0;
            return { ...candidate, hint, hintMatches, priority: Math.max(hintMatches, summaryMatches),
                hasHint: Boolean(hint || previousTopic) };
        });
        return ordered.sort((left, right) => right.priority - left.priority);
    },

    /** A stalled read retires its worker so it cannot queue more reads behind the timeout. */
    async readBody(message, account, signal) {
        try {
            const body = await GlobalMailService.mailApiCall(
                async () => {
                    const current = await browser.messages.get(message.id);
                    signal.throwIfAborted();
                    return this.isCurrent(current, message, account.accountId)
                        ? MessageService.getMessageContent(message.id)
                        : '';
                },
                'inbox-search-body'
            );
            return { body, timedOut: false };
        } catch (error) {
            return { body: '', timedOut: error?.code === 'THUNDERBIRD_MAIL_API_TIMEOUT' };
        }
    },

    /** Use header and body evidence, with all quoted phrases required for a match. */
    rank(query, message, account, body, hint = null, priority = 0) {
        const date = new Date(message.date);
        const dated = message.date != null && Number.isFinite(date.getTime());
        const subject = this.normalize(message.subject);
        const sender = this.normalize(message.author);
        const dateText = dated
            ? this.normalize(date.toISOString().slice(0, 10) + ' ' + query.formatDate.format(date))
            : '';
        const normalizedBody = this.normalize(body);
        const header = [subject, sender, dateText].join(' ');
        const phraseMatches = query.phrases.filter(phrase => phrase.test(header) || phrase.test(normalizedBody));
        if (phraseMatches.length !== query.phrases.length) {
            return null;
        }
        const bodyMatch = this.match([...query.phrases, ...query.terms], normalizedBody);
        const termCount = query.terms.filter(term => term.test(header) || term.test(normalizedBody)).length;
        const literal = termCount > 0 || phraseMatches.length > 0;
        const anchorIndex = !literal && priority > 0 && !query.identifiers.length && hint?.anchor
            ? (body || '').replace(/\s+/gu, ' ').trim().indexOf(hint.anchor) : -1;
        if (!literal && anchorIndex < 0) {
            return null;
        }
        const allIdentifiers = query.identifiers.length > 0
            && query.identifiers.every(term => term.test(header) || term.test(normalizedBody));
        const score = phraseMatches.length * 100 + termCount * 12
            + this.match(query.terms, subject).count * 4
            + this.match(query.terms, sender).count * 3 + bodyMatch.count;
        return {
            score,
            evidenceRank: allIdentifiers ? 2 : literal ? 1 : 0,
            related: !literal,
            id: message.id,
            timestamp: dated ? date.getTime() : null,
            subject: message.subject,
            author: message.author,
            accountName: account.accountName,
            accountId: account.accountId,
            message,
            excerpt: this.excerpt(body, literal ? bodyMatch.first : anchorIndex)
        };
    },

    /** Return a short substring of the original readable body around a matching passage. */
    excerpt(body, normalizedIndex) {
        if (normalizedIndex < 0) {
            return '';
        }
        const text = body.replace(/\s+/gu, ' ').trim();
        const start = Math.max(0, normalizedIndex - 65);
        return (start ? '…' : '') + text.slice(start, start + this.EXCERPT_LENGTH)
            + (text.length > start + this.EXCERPT_LENGTH ? '…' : '');
    },

    /** Keep the ranked shortlist bounded even when thousands of messages match. */
    keepResult(results, hit) {
        results.push(hit);
        results.sort((left, right) => right.evidenceRank - left.evidenceRank || right.score - left.score
            || (right.timestamp ?? -Infinity) - (left.timestamp ?? -Infinity)
            || left.id - right.id);
        if (results.length > this.RESULT_LIMIT) {
            results.pop();
        }
    },

    /** Verify a runtime ID still points to the same message in the same folder and account. */
    isCurrent(current, expected, accountId) {
        return Boolean(current && current.folder?.id === expected.folder?.id
            && current.folder?.accountId === accountId
            && MessageService.messageIdentity(current, accountId) === MessageService.messageIdentity(expected, accountId));
    },

    /** Open a verified search result as a user-initiated Thunderbird action. */
    async open(hit) {
        if (!await this.current(hit)) {
            return false;
        }
        await GlobalMailService.openInTab(hit.id);
        return true;
    },

    /** Resolve the exact, still-valid target of a locally generated search card. */
    async current(hit) {
        const current = await GlobalMailService.mailApiCall(
            () => browser.messages.get(hit.id), 'inbox-search-source'
        );
        return this.isCurrent(current, hit.message, hit.accountId) ? current : null;
    },

    /** Bound a user-requested local preview without including it in provider data. */
    async preview(hit) {
        if (!await this.current(hit)) {
            return null;
        }
        const body = await GlobalMailService.mailApiCall(
            () => MessageService.getMessageContent(hit.id), 'inbox-search-preview'
        );
        return await this.current(hit) ? body.slice(0, 3000) : null;
    },

    /** Recheck previous citations against the live mailbox and the unchanged scope. */
    async followUp(options, hits) {
        const { messages, failedAccounts } = await this.candidates(options);
        options.signal.throwIfAborted();
        const eligible = new Map(messages.map(({ message }) => [message.id, message]));
        const results = hits.filter(hit => this.isCurrent(eligible.get(hit.id), hit.message, hit.accountId));
        return {
            total: hits.length, checked: hits.length, unavailable: hits.length - results.length,
            failedAccounts, matches: results.length, results, stopped: false
        };
    }
};

if (typeof window !== 'undefined') {
    window.InboxSearchService = InboxSearchService;
}
