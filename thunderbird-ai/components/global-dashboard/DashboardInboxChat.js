/** Owns the inbox chat overlay and its temporary, local search turns. */
const DashboardInboxChat = class {
    constructor(manager) {
        this.manager = manager;
        this.turns = [];
        this.run = null;
        this.bubbleHidden = false;
        this.formatDate = new Intl.DateTimeFormat(I18n.getLanguage(), { dateStyle: 'medium' });
        this.formatCount = new Intl.NumberFormat(I18n.getLanguage());
    }

    /** Bind the panel's static controls and cancel any work when the dashboard closes. */
    initialize() {
        const names = ['Launcher', 'Bubble', 'Hide', 'Entry', 'Panel', 'Expand', 'Close', 'Reset',
            'Scope', 'Scroll', 'Intro', 'Turns', 'Form', 'Status', 'Input', 'Send', 'Stop'];
        this.elements = Object.fromEntries(names.map(name => [
            name, document.getElementById('inboxChat' + name)
        ]));
        const { Bubble, Entry, Hide, Expand, Close, Reset, Panel, Scope, Form, Input, Stop } = this.elements;
        Bubble.addEventListener('click', () => this.open(Bubble));
        Entry.addEventListener('click', () => Panel.hidden ? this.open(Entry) : this.close());
        Hide.addEventListener('click', () => {
            this.bubbleHidden = true;
            this.syncControls();
            Entry.focus();
        });
        Expand.addEventListener('click', () => {
            const expanded = Panel.classList.toggle('is-expanded');
            const label = I18n.t(expanded ? 'inboxChatRestore' : 'inboxChatExpand');
            Expand.setAttribute('aria-pressed', String(expanded));
            Expand.setAttribute('aria-label', label);
            Expand.title = label;
        });
        Close.addEventListener('click', () => this.close());
        Reset.addEventListener('click', () => this.reset());
        Scope.addEventListener('change', () => this.reset({ clearInput: false, focusInput: false }));
        Panel.addEventListener('keydown', event => {
            if (event.key === 'Escape' && !event.defaultPrevented && !event.isComposing) {
                event.preventDefault();
                this.close();
            }
        });
        Form.addEventListener('submit', event => {
            event.preventDefault();
            void this.submit();
        });
        Input.addEventListener('keydown', event => {
            if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
                event.preventDefault();
                if (!this.elements.Send.disabled) {
                    Form.requestSubmit();
                }
            }
        });
        Stop.addEventListener('click', () => this.stop());
        for (const starter of Panel.querySelectorAll('[data-inbox-chat-starter]')) {
            starter.addEventListener('click', () => {
                Input.value = I18n.t(starter.dataset.inboxChatStarter) + ' ';
                Input.focus();
            });
        }
        window.addEventListener('pagehide', () => this.reset({ focusInput: false }));
        this.syncControls();
    }

    /** Open without making the dashboard inert. Restore focus to the opener when closing. */
    open(opener) {
        this.opener = opener;
        this.elements.Panel.hidden = false;
        this.syncControls();
        this.elements.Input.focus();
    }

    close() {
        this.elements.Panel.hidden = true;
        this.syncControls();
        this.opener?.focus();
    }

    /** Keep selection available only while at least one inbox row is checked. */
    syncControls() {
        const { Bubble, Entry, Launcher, Panel, Scope, Intro, Reset, Send, Stop } = this.elements;
        const hasSelection = this.manager.selectedMessageIds.size > 0;
        Scope.querySelector('option[value="selection"]').disabled = !hasSelection;
        Send.disabled = Boolean(this.run) || (Scope.value === 'selection' && !hasSelection);
        Stop.hidden = !this.run || this.run.discarded;
        Stop.disabled = !this.run || this.run.controller.signal.aborted;
        Send.hidden = !Stop.hidden;
        Reset.disabled = !this.turns.length;
        Intro.hidden = this.turns.length > 0;
        Launcher.hidden = this.bubbleHidden || !Panel.hidden;
        const expanded = String(!Panel.hidden);
        Bubble.setAttribute('aria-expanded', expanded);
        Entry.setAttribute('aria-expanded', expanded);
    }

    /** Mark work as discarded before aborting so completed reads cannot repopulate the transcript. */
    reset({ clearInput = true, focusInput = true } = {}) {
        if (this.run) {
            this.run.discarded = true;
            this.run.controller.abort();
        }
        this.turns = [];
        this.elements.Turns.replaceChildren();
        this.setStatus('');
        if (clearInput) {
            this.elements.Input.value = '';
        }
        this.syncControls();
        if (focusInput) {
            this.elements.Input.focus();
        }
    }

    stop() {
        this.run?.controller.abort();
        this.syncControls();
        this.setStatus(I18n.t('inboxChatStopping'), true);
        this.elements.Input.focus();
    }

    /** Snapshot scope and dashboard filters at submission with at most four remembered turns. */
    async submit() {
        const { Input, Scope, Scroll, Panel, Stop } = this.elements;
        const question = Input.value.trim();
        const scope = Scope.value;
        const selectedIds = new Set(this.manager.selectedMessageIds);
        if (!question || this.run || (scope === 'selection' && !selectedIds.size)) {
            return;
        }
        const run = { controller: new AbortController(), discarded: false, coverage: null };
        this.run = run;
        const turn = this.createTurn(question, Scope.selectedOptions[0].textContent);
        Input.value = '';
        this.syncControls();
        turn.summary.textContent = I18n.t('inboxChatReadingHeaders');
        this.setStatus(turn.summary.textContent);
        turn.root.scrollIntoView({ block: 'nearest' });
        try {
            const result = await InboxSearchService.search({
                question, scope, selectedIds,
                filters: this.manager.searchFilters(),
                aiResults: this.manager.aiResults,
                signal: run.controller.signal,
                onProgress: coverage => {
                    run.coverage = coverage;
                    if (!run.discarded && !run.controller.signal.aborted) {
                        this.showProgress(turn, coverage);
                    }
                }
            });
            if (!run.discarded) {
                this.finish(turn, result, result.stopped);
            }
        } catch (_error) {
            if (!run.discarded) {
                if (run.controller.signal.aborted) {
                    this.finish(turn, run.coverage, true);
                } else {
                    this.announce(turn, 'inboxChatSearchFailed');
                }
            }
        } finally {
            this.run = null;
            const restoreInput = !Panel.hidden && document.activeElement === Stop;
            this.syncControls();
            if (restoreInput) {
                Input.focus({ preventScroll: true });
            }
            if (!run.discarded && !Panel.hidden && Scroll.scrollTop === 0 && this.turns.length === 1) {
                turn.root.scrollIntoView({ block: 'nearest' });
            }
        }
    }

    /** Append a user turn using text nodes for mail and input provided by the user. */
    createTurn(question, scope) {
        const root = this.element('article', 'inbox-chat-turn');
        const summary = this.element('p');
        const provisional = this.element('p');
        const sources = this.element('ul', 'inbox-chat-sources');
        root.append(this.element('p', 'inbox-chat-question', question),
            this.element('strong', '', scope), summary, provisional, sources);
        this.elements.Turns.append(root);
        this.turns.push(root);
        if (this.turns.length > 4) {
            this.turns.shift().remove();
        }
        return { root, summary, provisional, sources };
    }

    /** Report coverage independently from the number of matches. */
    coverageText(coverage) {
        return I18n.t('inboxChatCoverage', Object.fromEntries(
            ['total', 'checked', 'unavailable', 'failedAccounts', 'matches']
                .map(key => [key, this.formatCount.format(coverage[key])])
        ));
    }

    showProgress(turn, coverage) {
        this.announce(turn, 'inboxChatSearching', { coverage: this.coverageText(coverage) });
        const hit = coverage.results[0];
        turn.provisional.textContent = hit ? I18n.t('inboxChatProvisional', {
            subject: hit.subject || I18n.t('dashboardNoSubject')
        }) : '';
    }

    /** Show available local sources and distinguish a partial lookup from a completed one. */
    finish(turn, coverage, stopped = false) {
        turn.provisional.textContent = '';
        if (!coverage || coverage.emptyQuery) {
            this.announce(turn, stopped ? 'inboxChatStoppedEarly' : 'inboxChatQueryRequired');
            return;
        }
        const incomplete = coverage.checked < coverage.total || coverage.unavailable || coverage.failedAccounts;
        const key = stopped ? 'inboxChatStopped' : incomplete ? 'inboxChatPartial' : 'inboxChatComplete';
        this.announce(turn, key, { coverage: this.coverageText(coverage) });
        if (coverage.matches > coverage.results.length) {
            turn.root.append(this.element('p', '', I18n.t('inboxChatLimited', {
                count: this.formatCount.format(coverage.results.length)
            })));
        }
        this.appendPage(turn.sources, coverage.results, 0);
    }

    announce(turn, key, parameters) {
        const message = I18n.t(key, parameters);
        turn.summary.textContent = message;
        this.setStatus(message);
    }

    /** Announce progress without repeating transcript text in the composer. */
    setStatus(message, visible = false) {
        this.elements.Status.classList.toggle('is-visible', visible);
        this.elements.Status.textContent = message;
    }

    /** Append a bounded page of sources while keeping keyboard focus in the results. */
    appendPage(list, results, start) {
        const next = start + InboxSearchService.PAGE_SIZE;
        const cards = results.slice(start, next).map(hit => this.createSource(hit));
        list.append(...cards);
        if (next < results.length) {
            const row = this.element('li');
            const more = this.button('inboxChatMore');
            row.append(more);
            list.append(row);
            more.addEventListener('click', () => {
                row.remove();
                this.appendPage(list, results, next)?.focus();
            });
        }
        return cards[0]?.querySelector('button');
    }

    /** Build actions locally and use the exact matched message as the action target. */
    createSource(hit) {
        const card = this.element('li', 'inbox-chat-source');
        const heading = this.element('h3', '', hit.subject || I18n.t('dashboardNoSubject'));
        const metadata = [hit.author || I18n.t('dashboardUnknownSender'), hit.accountName];
        if (hit.timestamp !== null) {
            metadata.push(this.formatDate.format(hit.timestamp));
        }
        card.append(heading, this.element('p', '', metadata.filter(Boolean).join(' · ')));
        if (hit.excerpt) {
            card.append(this.element('blockquote', '', hit.excerpt));
        }
        const open = this.button('inboxChatOpen');
        open.addEventListener('click', async () => {
            open.disabled = true;
            try {
                if (!await InboxSearchService.open(hit)) {
                    this.setStatus(I18n.t('inboxChatOpenFailed'), true);
                }
            } catch (_error) {
                this.setStatus(I18n.t('inboxChatOpenFailed'), true);
            } finally {
                open.disabled = false;
            }
        });
        card.append(open);
        return card;
    }

    button(key) {
        const button = this.element('button', '', I18n.t(key));
        button.type = 'button';
        return button;
    }

    element(tag, className = '', text = '') {
        const node = document.createElement(tag);
        node.className = className;
        node.textContent = text;
        return node;
    }
};

if (typeof window !== 'undefined') {
    window.DashboardInboxChat = DashboardInboxChat;
}
