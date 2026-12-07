/** Renders verified email actions and a temporary dashboard card for an off-screen result. */
const InboxChatSources = class {
    constructor(chat) {
        this.chat = chat;
        this.temporary = null;
    }

    /** Build actions from local message metadata and keep previews out of requests to AI. */
    create(hit, { inOverview = false } = {}) {
        const chat = this.chat;
        const card = chat.element('li', 'inbox-chat-source');
        card.tabIndex = -1;
        const metadata = [hit.author || I18n.t('dashboardUnknownSender'), hit.accountName];
        if (hit.timestamp !== null) {
            metadata.push(chat.formatDate.format(hit.timestamp));
        }
        card.append(chat.element('h3', '', hit.subject || I18n.t('dashboardNoSubject')),
            chat.element('p', '', metadata.filter(Boolean).join(' · ')));
        if (hit.excerpt) {
            card.append(chat.element('blockquote', '', hit.excerpt));
        }

        const open = this.action('inboxChatOpen', () => InboxSearchService.open(hit));
        card.append(open);
        if (hit.related) {
            card.append(chat.element('p', 'inbox-chat-related', I18n.t('inboxChatRelated')));
        }
        const actions = chat.element('div', 'inbox-chat-source-actions');
        const feedback = chat.element('p', 'inbox-chat-source-status');
        feedback.setAttribute('role', 'status');
        const preview = chat.element('p', 'inbox-chat-mail-preview');
        preview.hidden = true;
        actions.append(this.action('inboxChatPreview', async () => {
            if (!preview.hidden) {
                preview.hidden = true;
                preview.textContent = '';
                return true;
            }
            const body = await InboxSearchService.preview(hit);
            if (body === null) {
                return false;
            }
            preview.textContent = body || I18n.t('dashboardPreviewEmpty');
            preview.hidden = false;
            return true;
        }));
        if (!inOverview) {
            actions.append(this.action('inboxChatShowInDashboard', button => this.show(hit, button)));
        }
        for (const [mode, key] of [
            ['summarize', 'inboxChatSummarize'], ['reply', 'inboxChatSuggestReply'], ['chat', 'inboxChatSingleMail']
        ]) {
            actions.append(this.action(key, async () => {
                const current = await InboxSearchService.current(hit);
                if (!current) {
                    return false;
                }
                await chat.manager.openMessageWorkspace(current, mode);
                return true;
            }));
        }
        card.append(actions, preview, feedback);
        return card;
    }

    action(key, handler) {
        const button = this.chat.button(key);
        button.addEventListener('click', async () => {
            const feedback = button.closest?.('.inbox-chat-source')?.querySelector('.inbox-chat-source-status');
            const errorText = I18n.t('inboxChatOpenFailed');
            const showError = () => {
                if (feedback) {
                    feedback.textContent = errorText;
                } else {
                    this.chat.setStatus(errorText, true);
                }
            };
            if (feedback) {
                feedback.textContent = '';
            }
            button.disabled = true;
            try {
                if (!await handler(button)) {
                    showError();
                }
            } catch (_error) {
                showError();
            } finally {
                button.disabled = false;
            }
        });
        return button;
    }

    /** Locate a visible row or show the exact result in a separate section above the inbox list. */
    async show(hit, opener) {
        const current = await InboxSearchService.current(hit);
        if (!current || !opener.isConnected) {
            return false;
        }
        this.clear();
        const chat = this.chat;
        const accounts = chat.manager.elements.accounts;
        const row = accounts.querySelector('[data-inbox-message-id="' + current.id + '"]');
        const position = { scrollX: window.scrollX, scrollY: window.scrollY, listScrollTop: accounts.scrollTop };
        chat.close();
        if (row) {
            row.scrollIntoView({ block: 'center' });
            row.querySelector('.dashboard-message-select')?.focus({ preventScroll: true });
            return true;
        }

        const section = chat.element('section', 'dashboard-account inbox-chat-overview-result');
        const heading = chat.element('h2', '', I18n.t('inboxChatOverviewResults'));
        const back = chat.button('inboxChatBackToOverview');
        const list = chat.element('ul', 'inbox-chat-sources');
        list.append(this.create(hit, { inOverview: true }));
        section.append(heading, back, list);
        this.temporary = { section, ...position, opener };
        back.addEventListener('click', () => this.clear({ reopen: true }));
        accounts.before(section);
        section.scrollIntoView({ block: 'start' });
        back.focus({ preventScroll: true });
        return true;
    }

    /** Remove the temporary card and leave the dashboard's view settings and selection untouched. */
    clear({ reopen = false } = {}) {
        const view = this.temporary;
        if (!view) {
            return;
        }
        this.temporary = null;
        view.section.remove();
        window.scrollTo(view.scrollX, view.scrollY);
        this.chat.manager.elements.accounts.scrollTop = view.listScrollTop;
        if (reopen) {
            this.chat.open(this.chat.opener || this.chat.elements.Entry);
            view.opener.focus({ preventScroll: true });
        }
    }
};

globalThis.InboxChatSources = InboxChatSources;
