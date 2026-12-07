/**
 * Connects the global dashboard to shared background AI workflows and stores
 * bounded score and search metadata locally. Full email bodies remain background-owned.
 */
const DashboardAIService = {
    MAX_STORED_RESULTS: 1000,
    mutation: Promise.resolve(),

    /** Restore and validate locally persisted score metadata. */
    async loadResults() {
        const stored = await browser.storage.local.get(CONFIG.STORAGE_KEYS.DASHBOARD_AI_RESULTS);
        return this.normalizeResults(stored[CONFIG.STORAGE_KEYS.DASHBOARD_AI_RESULTS]);
    },

    /** Merge successful scores while optionally protecting every existing record. */
    async saveResults(existingResults, newResults, model, options = {}) {
        const analyzedAt = new Date().toISOString();
        return this.editResults(existingResults, merged => {
            for (const result of newResults) {
                const normalized = this.normalizeResult({ ...result, model, analyzedAt });
                const storageKey = result.storageKey;
                const previous = merged[storageKey];
                if (normalized && storageKey && !(options.preserveExisting === true && previous)) {
                    if (!normalized.searchHint && previous?.searchHint) {
                        normalized.searchHint = previous.searchHint;
                    }
                    merged[storageKey] = normalized;
                }
            }
            return Object.fromEntries(Object.entries(merged)
                .sort((left, right) => right[1].analyzedAt.localeCompare(left[1].analyzedAt))
                .slice(0, this.MAX_STORED_RESULTS));
        });
    },

    /** Serialize cache changes so a stale dashboard cannot put cleared hints back. */
    async editResults(fallback, update) {
        const key = CONFIG.STORAGE_KEYS.DASHBOARD_AI_RESULTS;
        const write = async () => {
            const stored = await browser.storage.local.get(key);
            const current = this.normalizeResults(Object.hasOwn(stored, key) ? stored[key] : fallback);
            const next = update(current);
            await browser.storage.local.set({ [key]: next });
            return next;
        };
        if (globalThis.navigator?.locks) {
            return navigator.locks.request(key, write);
        }
        const pending = this.mutation.then(write, write);
        this.mutation = pending.then(() => undefined, () => undefined);
        return pending;
    },

    /** Remove optional hint text while keeping the score and correction history. */
    clearSearchHints() {
        return this.editResults({}, results => {
            for (const result of Object.values(results)) {
                delete result.searchHint;
            }
            return results;
        });
    },

    /** Split the current selection into messages to analyze and persisted scores to skip. */
    createAnalysisPlan(accounts, selectedMessageIds, includeAnalyzed = false) {
        const selectedIds = new Set(
            [...(selectedMessageIds || [])]
                .filter(messageId => messageId !== undefined && messageId !== null)
                .map(messageId => String(messageId))
        );
        const selectedMessages = new Map();
        for (const account of accounts || []) {
            for (const message of account.messages || []) {
                const messageId = String(message.id);
                if (selectedIds.has(messageId) && !selectedMessages.has(messageId)) {
                    selectedMessages.set(messageId, message);
                }
            }
        }
        const messageIds = [...selectedMessages.values()]
            .filter(message => includeAnalyzed || !message.aiAnalysis)
            .map(message => message.id);
        return {
            messageIds,
            selectedCount: selectedMessages.size,
            skippedCount: selectedMessages.size - messageIds.length
        };
    },

    /** Send a prepared non-empty plan and avoid an API message for an empty plan. */
    async analyzePlan(plan) {
        if (!plan?.messageIds?.length) {
            return null;
        }
        return this.analyze(plan.messageIds, plan.expectedProvider);
    },

    /** Attach matching stored scores to Thunderbird header objects. */
    attachResults(accounts, results) {
        for (const account of accounts) {
            for (const message of account.messages || []) {
                message.aiAnalysis = results[this.messageKey(account, message)] || null;
            }
        }
        return accounts;
    },

    /** Add stable storage keys to background scores before local persistence. */
    addStorageKeys(accounts, scores) {
        const keysByMessageId = new Map();
        for (const account of accounts) {
            for (const message of account.messages || []) {
                keysByMessageId.set(String(message.id), this.messageKey(account, message));
            }
        }
        return scores.map(score => ({
            ...score,
            storageKey: keysByMessageId.get(String(score.messageId)) || null
        }));
    },

    /** Prefer the RFC Message-ID because Thunderbird numeric IDs expire after restart. */
    messageKey(account, message) {
        return MessageService.messageIdentity(message, account?.accountId);
    },

    /** Request the shared background coordinator to analyze selected messages. */
    async analyze(messageIds, expectedProvider) {
        const response = await this.sendRequest({
            action: CONFIG.ACTIONS.DASHBOARD_BULK_TRIAGE,
            messageIds,
            ...(expectedProvider ? { expectedProvider } : {})
        }, 'dashboardAnalysisFailed');
        if (!response?.success) {
            throw this.presentationError(response?.error || I18n.t('dashboardAnalysisFailed'));
        }
        return response.data;
    },

    /** Archive one correction in the background and return its validated score metadata. */
    async submitFeedback(message, reasons) {
        const analysis = message?.aiAnalysis;
        const response = await this.sendRequest({
            action: CONFIG.ACTIONS.DASHBOARD_SAVE_FEEDBACK,
            messageId: message.id,
            originalScores: {
                importanceScore: analysis.importanceScore,
                spamScore: analysis.spamScore,
                riskScore: analysis.riskScore
            },
            correctedScores: {
                importanceScore: message.correctedImportanceScore,
                spamScore: message.correctedSpamScore,
                riskScore: message.correctedRiskScore
            },
            reasons,
            sourceModel: analysis.model
        }, 'dashboardFeedbackSaveFailed');
        if (!response?.success) {
            throw this.presentationError(response?.error || I18n.t('dashboardFeedbackSaveFailed'));
        }
        return response.data;
    },

    /** Hide raw runtime details after safe delivery retries are exhausted. */
    async sendRequest(message, fallbackKey) {
        try {
            return await RetryService.sendRuntimeMessage(message);
        } catch (error) {
            console.error('Dashboard background request failed:', error);
            throw this.presentationError(I18n.t(fallbackKey));
        }
    },

    /** Mark localized background responses as safe for the dashboard status area. */
    presentationError(message) {
        return Object.assign(new Error(message), { userFacing: true });
    },

    /** Replace the visible score while retaining a durable user-correction marker. */
    async saveCorrection(existingResults, account, message, correction) {
        const storageKey = this.messageKey(account, message);
        const correctedAt = String(correction?.correctedAt || '');
        const riskScore = this.normalizeScore(correction?.riskScore);
        if (riskScore === null) {
            throw new Error(I18n.t('dashboardFeedbackInvalid'));
        }
        const normalized = this.normalizeResult({
            importanceScore: correction?.importanceScore,
            spamScore: correction?.spamScore,
            riskScore,
            analyzedAt: correctedAt,
            correctedAt,
            corrected: true,
            model: message?.aiAnalysis?.model || null,
            reasons: correction?.reasons
        });
        if (!normalized) {
            throw new Error(I18n.t('dashboardFeedbackInvalid'));
        }
        return this.editResults(existingResults, merged => {
            const searchHint = merged[storageKey]?.searchHint;
            if (searchHint) {
                normalized.searchHint = searchHint;
            }
            merged[storageKey] = normalized;
            return merged;
        });
    },

    /** Open the existing single-message workspace in its requested AI mode. */
    async openWorkspace(messageId, mode) {
        await SingleMailWorkspaceService.openExpanded(messageId, mode, 'dashboard');
    },

    /** Reject malformed or stale storage data without exposing it to rendering code. */
    normalizeResults(value) {
        if (!value || typeof value !== 'object' || Array.isArray(value)) {
            return {};
        }
        return Object.fromEntries(
            Object.entries(value)
                .map(([messageId, result]) => [messageId, this.normalizeResult(result)])
                .filter(([_messageId, result]) => result !== null)
        );
    },

    /** Normalize one score record to the stable dashboard persistence contract. */
    normalizeResult(result) {
        const importanceScore = this.normalizeScore(result?.importanceScore);
        const spamScore = this.normalizeScore(result?.spamScore);
        const riskMissing = result?.riskScore === undefined
            || result?.riskScore === null
            || result?.riskScore === '';
        const riskScore = riskMissing ? null : this.normalizeScore(result?.riskScore);
        const analyzedAt = String(result?.analyzedAt || '');
        if (importanceScore === null
            || spamScore === null
            || (!riskMissing && riskScore === null)
            || !/^\d{4}-\d{2}-\d{2}T/u.test(analyzedAt)) {
            return null;
        }
        const searchHint = result.searchHint ? DashboardSearchHints.normalize(result.searchHint) : null;
        return {
            importanceScore,
            spamScore,
            riskScore,
            analyzedAt,
            model: typeof result.model === 'string' ? result.model : null,
            corrected: result?.corrected === true,
            correctedAt: typeof result?.correctedAt === 'string' ? result.correctedAt : null,
            reasons: this.normalizeReasons(result?.reasons),
            ...(searchHint ? { searchHint } : {})
        };
    },

    normalizeReasons(reasons) {
        const allowed = new Set(CONFIG.AI.SCORE_FEEDBACK_CATEGORIES);
        const normalizeSection = section => ({
            categories: Array.isArray(section?.categories)
                ? [...new Set(section.categories.map(String).filter(value => allowed.has(value)))]
                : [],
            text: String(section?.text || '').trim()
                .slice(0, CONFIG.AI.DASHBOARD_FEEDBACK_REASON_CHARACTERS)
        });
        return {
            importance: normalizeSection(reasons?.importance),
            spam: normalizeSection(reasons?.spam),
            risk: normalizeSection(reasons?.risk)
        };
    },

    normalizeScore(value) {
        if (value === null || value === undefined || value === '') {
            return null;
        }
        const score = Number(value);
        return Number.isFinite(score) && score >= 0 && score <= 100 ? Math.round(score) : null;
    }
};

if (typeof window !== 'undefined') {
    window.DashboardAIService = DashboardAIService;
}
