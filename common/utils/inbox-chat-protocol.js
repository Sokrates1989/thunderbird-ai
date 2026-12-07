/** Shared limits and provider settings observed by the dashboard and background chat. */
const InboxChatProtocol = {
    PORT: 'inbox-chat-answer',
    MAX_SOURCES: 5,
    MAX_QUESTION: 400,
    MAX_EXCERPT: 242,
    MAX_SUBJECT: 180,
    MAX_SENDER: 160,
    MAX_INPUT: 6000,
    MAX_ANSWER: 4000,

    /** Return whether a storage update might change the selected chat destination or model. */
    providerChanged(changes, area) {
        return area === 'local' && [
            CONFIG.STORAGE_KEYS.AI_PROVIDER,
            CONFIG.STORAGE_KEYS.AI_PROVIDER_CONFIGURATIONS,
            CONFIG.STORAGE_KEYS.OPENAI_API_KEY,
            CONFIG.STORAGE_KEYS.MODEL,
            CONFIG.STORAGE_KEYS.CHAT_MODEL
        ].some(key => key && Object.hasOwn(changes, key));
    },

    /** Compact provider-bound strings and apply the exact field limit. */
    text(value, limit) {
        return typeof value === 'string'
            ? value.replace(/[\s\u0000-\u001f\u007f]+/gu, ' ').trim().slice(0, limit)
            : '';
    }
};

globalThis.InboxChatProtocol = InboxChatProtocol;
