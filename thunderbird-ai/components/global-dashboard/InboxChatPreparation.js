/** Offers optional analysis and removal of locally stored search hints from Inbox Chat. */
const InboxChatPreparation = class {
    constructor(chat) {
        this.chat = chat;
        this.coverage = null;
        this.dismissed = false;
        this.waiting = false;
    }

    initialize() {
        const ids = ['Root', 'Tip', 'Coverage', 'Select', 'Analyze', 'Dismiss', 'Clear'];
        this.elements = Object.fromEntries(ids.map(id => [id, document.getElementById('inboxChatPrep' + id)]));
        this.elements.Select.addEventListener('click', () => {
            this.chat.close();
            this.chat.manager.elements.accounts.querySelector('.dashboard-message-select')?.focus();
        });
        this.elements.Analyze.addEventListener('click', () => void this.reviewAnalysis());
        this.elements.Clear.addEventListener('click', () => void this.clear());
        this.elements.Dismiss.addEventListener('click', () => {
            this.dismissed = true;
            this.refresh();
            this.chat.elements.Input.focus();
        });
    }

    /** Keep the count tied to the last completed scope and never start analysis here. */
    showCoverage(result) {
        this.coverage = result?.total > 0 && Number.isInteger(result.hinted) ? result : null;
        this.refresh();
    }

    /** Update actions from the live dashboard selection and saved cache. */
    refresh() {
        const { Root, Tip, Coverage, Analyze, Clear } = this.elements;
        const incomplete = this.coverage && this.coverage.hinted < this.coverage.total;
        const records = this.chat.hintRecords || this.chat.manager.aiResults || {};
        const canClear = Object.values(records).some(result => result.searchHint);
        Tip.hidden = !incomplete || this.dismissed;
        Clear.hidden = !canClear;
        Root.hidden = Tip.hidden && Clear.hidden;
        const busy = this.waiting || this.chat.manager.busy || this.chat.run || this.chat.answers.sending;
        Clear.disabled = Boolean(busy);
        Analyze.disabled = Boolean(busy) || !this.chat.manager.selectedMessageIds.size;
        if (incomplete) {
            Coverage.textContent = I18n.t('inboxChatHintCoverage', {
                hinted: this.chat.formatCount.format(this.coverage.hinted),
                total: this.chat.formatCount.format(this.coverage.total)
            });
        }
    }

    /** Show the intended provider and selected unscored count before the existing analysis runs. */
    async reviewAnalysis() {
        if (this.waiting || this.chat.manager.busy || this.chat.run || this.chat.answers.sending) {
            return;
        }
        const controller = this.chat.manager.analysisController;
        if (!controller) {
            return;
        }
        this.waiting = true;
        this.refresh();
        try {
            const key = CONFIG.STORAGE_KEYS.AI_PROVIDER;
            const settings = await browser.storage.local.get(key);
            const provider = Object.hasOwn(CONFIG.AI.PROVIDERS, settings[key])
                ? settings[key] : CONFIG.AI.DEFAULT_PROVIDER;
            const modelProvider = I18n.t(CONFIG.AI.PROVIDERS[provider].labelKey);
            const plan = controller.createPlan(this.chat.manager.selectedMessageIds, false);
            if (!plan.messageIds.length) {
                this.chat.setStatus(I18n.t('inboxChatNoUnscoredSelection'), true);
                return;
            }
            if (window.confirm(I18n.t('inboxChatConfirmHintAnalysis', {
                count: this.chat.formatCount.format(plan.messageIds.length), provider: modelProvider
            }))) {
                this.chat.close();
                await controller.execute({ ...plan, expectedProvider: provider }, false, 'selection');
            }
        } catch (_error) {
            this.chat.setStatus(I18n.t('dashboardAnalysisFailed'), true);
        } finally {
            this.waiting = false;
            this.refresh();
        }
    }

    /** Remove persisted hints without dropping scores, corrections or current single-mail results. */
    async clear() {
        if (this.waiting || this.chat.manager.busy || this.chat.run || this.chat.answers.sending
            || !window.confirm(I18n.t('inboxChatConfirmClearHints'))) {
            return;
        }
        this.waiting = true;
        this.refresh();
        try {
            this.chat.hintRecords = await DashboardAIService.clearSearchHints();
            this.chat.manager.aiResults = this.chat.hintRecords;
            DashboardAIService.attachResults(this.chat.manager.sourceAccounts, this.chat.hintRecords);
            this.showCoverage(null);
            this.chat.setStatus(I18n.t('inboxChatHintsCleared'), true);
            this.chat.elements.Input.focus();
        } catch (_error) {
            this.chat.setStatus(I18n.t('inboxChatHintsClearFailed'), true);
        } finally {
            this.waiting = false;
            this.refresh();
        }
    }
};

globalThis.InboxChatPreparation = InboxChatPreparation;
