/** Bounds optional search metadata from the provider and from local storage. */
const DashboardSearchHints = {
    TOPIC_LIMIT: 120,
    KEYWORD_LIMIT: 32,
    KEYWORD_COUNT: 6,
    ANCHOR_LIMIT: 100,
    MIN_ANCHOR: 16,

    compact(value) {
        return typeof value === 'string' ? value.replace(/\s+/gu, ' ').trim() : '';
    },

    /** Reject invalid fields independently so old or incomplete responses still save their scores. */
    normalize(value) {
        if (!value || typeof value !== 'object' || Array.isArray(value)) {
            return null;
        }
        const text = (input, limit) => {
            const compacted = this.compact(input);
            return compacted.length <= limit && !/[\p{Cc}\p{Cf}]/u.test(compacted) ? compacted : '';
        };
        const topic = text(value.topic, this.TOPIC_LIMIT);
        const keywords = Array.isArray(value.keywords)
            ? [...new Set(value.keywords.slice(0, 16)
                .map(item => text(item, this.KEYWORD_LIMIT).toLowerCase())
                .filter(Boolean))].slice(0, this.KEYWORD_COUNT)
            : [];
        if (!topic && !keywords.length) {
            return null;
        }
        const anchor = text(value.anchor, this.ANCHOR_LIMIT);
        return { topic, keywords, ...(anchor.length >= this.MIN_ANCHOR ? { anchor } : {}) };
    },

    /** Keep a provider anchor only when it is a verbatim part of the readable message. */
    fromAnalysis(value, body) {
        const hint = this.normalize(value);
        if (hint?.anchor && !this.compact(body).includes(hint.anchor)) {
            delete hint.anchor;
        }
        return hint;
    }
};

globalThis.DashboardSearchHints = DashboardSearchHints;
