import assert from 'node:assert/strict';
import test from 'node:test';
import { performance } from 'node:perf_hooks';
import { createContext, loadScript } from '../test-support/load-script.mjs';

const dashboard = 'thunderbird-ai/components/global-dashboard/';

/** Create synthetic multi-page inboxes and exercise the real mail and MIME helpers. */
function mailbox(options = {}) {
    const size = options.size || 111;
    const accountIds = ['work', 'personal', ...(options.failed ? ['offline'] : [])];
    const headers = accountIds.slice(0, 2).flatMap((accountId, accountIndex) =>
        Array.from({ length: size }, (_, index) => {
            const id = accountIndex * size + index + 1;
            return {
                id,
                subject: id === 212 ? 'Project Linden' : 'General update',
                author: id === 212 ? 'Project Office <office@example.test>' : 'News <news@example.test>',
                read: index === size - 1,
                date: new Date(Date.UTC(2025, 0, size - index)),
                folder: { id: accountId + '/Inbox', accountId },
                headerMessageId: 'message-' + id
            };
        }));
    const reads = [];
    const queries = [];
    const pages = new Map();
    const aborted = [];
    const opened = [];
    let active = 0;
    let maxActive = 0;
    let aiCalls = 0;
    const unexpectedAI = () => {
        aiCalls += 1;
        throw new Error('Inbox search must not call AI');
    };
    const context = createContext({
        fetch: unexpectedAI,
        I18n: { getLanguage: () => 'en', t: key => key },
        browser: {
            runtime: { sendMessage: unexpectedAI },
            accounts: {
                list: async () => accountIds.map(id => ({
                    id, type: 'imap', name: id,
                    rootFolder: { subFolders: [{ id: id + '/Inbox', specialUse: ['inbox'] }] }
                }))
            },
            messages: {
                async query(query) {
                    queries.push(query);
                    if (query.folderId.startsWith('offline/')) {
                        throw new Error('Unavailable account');
                    }
                    const messages = headers.filter(header => header.folder.id === query.folderId
                        && (query.read === undefined || query.read === header.read));
                    const id = query.folderId;
                    pages.set(id, messages.slice(100));
                    return { id: messages.length > 100 ? id : null, messages: messages.slice(0, 100) };
                },
                async continueList(id) {
                    await options.continueList?.(id);
                    const rest = pages.get(id);
                    pages.set(id, rest.slice(100));
                    return { id: options.keepPageOpen || rest.length > 100 ? id : null, messages: rest.slice(0, 100) };
                },
                async abortList(id) {
                    aborted.push(id);
                },
                async get(id) {
                    return headers.find(header => header.id === id);
                },
                async getFull(id) {
                    reads.push(id);
                    active += 1;
                    maxActive = Math.max(maxActive, active);
                    try {
                        await options.read?.(id);
                        if (options.unavailable === id) {
                            throw new Error('Body unavailable');
                        }
                        const body = options.body?.(id) ?? (id === 222
                            ? 'Die aktuelle Frist für das Projekt Linden steht unter Referenz PL-42.'
                            : id === 211 ? 'Archive reference PL-420.' : 'Weekly notes.');
                        return { contentType: 'text/plain', body };
                    } finally {
                        active -= 1;
                    }
                }
            },
            messageDisplay: { open: async entry => opened.push(entry) }
        }
    });
    for (const script of ['common/utils/retry.js', 'common/utils/message.js', 'common/utils/dashboard-search-hints.js',
        dashboard + 'GlobalMailService.js', dashboard + 'GlobalMailViewService.js',
        dashboard + 'DashboardAIService.js', dashboard + 'InboxSearchService.js']) {
        loadScript(context, script);
    }
    const service = context.InboxSearchService;
    const search = (overrides = {}) => service.search({
        question: 'In welcher E-Mail finde ich Informationen über PL-42?',
        scope: 'all', filters: {}, aiResults: {}, selectedIds: new Set(),
        signal: new AbortController().signal, onProgress() {},
        ...overrides
    });
    return {
        context, service, headers, search, reads, queries, aborted, opened,
        maxActive: () => maxActive, aiCalls: () => aiCalls
    };
}

test('finds older, read body-only matches across multiple inbox pages with zero AI calls', async () => {
    const fixture = mailbox();
    const progress = [];
    const result = await fixture.search({ onProgress: update => progress.push(update) });
    assert.equal(result.total, 222);
    assert.equal(result.checked, 222);
    assert.equal(result.matches, 1);
    assert.equal(result.results[0].id, 222);
    assert.match(result.results[0].excerpt, /Projekt Linden.*PL-42/);
    assert.equal(result.unavailable, 0);
    assert.equal(fixture.queries.length, 2);
    assert.ok(fixture.queries.every(query => query.read === undefined));
    assert.ok(fixture.maxActive() <= 4);
    assert.ok(progress.some(update => update.checked > 0 && update.checked < 222));
    assert.equal(fixture.aiCalls(), 0);
});

test('applies all current filter predicates before display limits and leaves the view untouched', async () => {
    const fixture = mailbox();
    const filters = {
        includeRead: false,
        selectedSenders: ['project office <office@example.test>'],
        fromDate: '2025-01-01',
        toDate: '2025-12-31',
        aiStatusFilter: 'probably-not-spam',
        importanceMinimum: 70,
        riskMinimum: 15,
        limit: 1,
        combinedLimit: 1
    };
    const aiResults = {
        [JSON.stringify(['header', 'personal', 'message-212'])]: {
            importanceScore: 90, spamScore: 20, riskScore: 25
        }
    };
    const result = await fixture.search({
        scope: 'filters', filters, aiResults, question: '"Project Linden"'
    });
    assert.equal(result.total, 1);
    assert.equal(result.results[0].id, 212);
    assert.deepEqual(fixture.reads, [212]);
    assert.ok(fixture.queries.every(query => query.read === false));
    assert.equal(filters.combinedLimit, 1);
    assert.equal(fixture.headers[211].aiAnalysis, undefined);
});

test('filtered searches can find messages beyond both dashboard caps', async () => {
    const fixture = mailbox();
    const result = await fixture.search({
        scope: 'filters', filters: { includeRead: true, limit: 1, combinedLimit: 1 }
    });
    assert.equal(result.total, 222);
    assert.equal(result.results[0].id, 222);
});

test('limits selection scope to checked messages, including a read message, and never widens it', async () => {
    const fixture = mailbox();
    const empty = await fixture.search({ scope: 'selection' });
    assert.equal(empty.total, 0);
    assert.equal(fixture.queries.length, 0);
    const filtered = await fixture.search({ scope: 'selection', selectedIds: new Set([222]) });
    assert.equal(filtered.total, 1);
    assert.equal(filtered.results[0].id, 222);
    assert.deepEqual(fixture.reads, [222]);
});

test('keeps available results and counts both inaccessible bodies and failed inboxes', async () => {
    const fixture = mailbox({ failed: true, unavailable: 15 });
    const result = await fixture.search();
    assert.equal(result.failedAccounts, 1);
    assert.equal(result.unavailable, 1);
    assert.equal(result.checked, 222);
    assert.equal(result.results[0].id, 222);
});

test('cancels paginated inbox reads and aborts active Thunderbird list cursors', async () => {
    const controller = new AbortController();
    const fixture = mailbox({
        keepPageOpen: true,
        continueList() { controller.abort(); }
    });
    await assert.rejects(fixture.search({ signal: controller.signal }), { name: 'AbortError' });
    assert.deepEqual(fixture.reads, []);
    assert.deepEqual(fixture.aborted.sort(), ['personal/Inbox', 'work/Inbox']);
});

test('does not queue new body reads or emit late progress after cancellation', async () => {
    const controller = new AbortController();
    const fixture = mailbox({ read() { controller.abort(); } });
    let updates = 0;
    const result = await fixture.search({
        signal: controller.signal,
        onProgress() { updates += 1; }
    });
    assert.equal(result.stopped, true);
    assert.ok(fixture.reads.length <= 4);
    assert.equal(updates, 1);
});

test('treats a moved result as stale before attempting to open it', async () => {
    const fixture = mailbox();
    const result = await fixture.search();
    const hit = result.results[0];
    assert.equal(await fixture.service.open(hit), true);
    fixture.headers[221] = { ...fixture.headers[221], folder: { id: 'personal/Archive', accountId: 'personal' } };
    assert.equal(await fixture.service.open(hit), false);
    assert.equal(fixture.opened.length, 1);
    assert.equal(fixture.opened[0].messageId, 222);
});

test('cached analysis improves early results and finds related wording in a 1,060-message fixture', async t => {
    const bodies = {
        1059: 'The freight surcharge appears on the November invoice.',
        1057: 'The scheduled carrier supplement was added to the earlier statement.',
        1055: 'Use reference ZX-910 for this purchase.',
        1053: 'The project deadline is 18 May.',
        2: 'Weekly notes about the canteen.'
    };
    const f = mailbox({
        size: 530,
        body: id => bodies[id] || 'Weekly notes.',
        read: id => id % 16 === 0 ? new Promise(resolve => setTimeout(resolve, 1)) : undefined
    });
    const lookup = id => JSON.stringify(['header', id > 530 ? 'personal' : 'work', 'message-' + id]);
    const record = (topic, anchor, corrected = false) => ({
        importanceScore: 60, spamScore: 10, riskScore: 5, analyzedAt: '2025-01-01T00:00:00.000Z',
        corrected, searchHint: { topic, keywords: [topic], anchor }
    });
    const mixed = {
        [lookup(1059)]: record('freight surcharge', bodies[1059], true),
        [lookup(1057)]: record('freight surcharge', bodies[1057]),
        [lookup(2)]: record('freight surcharge ZX-910 project deadline', 'An anchor that used to exist.'),
        [lookup(1053)]: { importanceScore: 90, spamScore: 5, riskScore: 0 },
        [lookup(2001)]: record('freight surcharge', 'A removed mail that is outside the inbox.')
    };
    const metrics = async (question, aiResults, expected) => {
        const start = performance.now();
        const alreadyRead = f.reads.length;
        let first = null;
        const result = await f.search({
            question,
            aiResults,
            onProgress(update) {
                if (!first && update.results.some(hit => expected.includes(hit.id))) {
                    first = { ms: performance.now() - start, reads: f.reads.length - alreadyRead };
                }
            }
        });
        return {
            first, full: performance.now() - start,
            top: Array.from(result.results.slice(0, 5), hit => hit.id), result
        };
    };
    const plain = await metrics('freight surcharge', {}, [1059, 1057]);
    const hinted = await metrics('freight surcharge', mixed, [1059, 1057]);
    assert.deepEqual(plain.top, [1059]);
    assert.deepEqual(hinted.top, [1059, 1057]);
    assert.equal(hinted.result.results[1].related, true);
    assert.match(hinted.result.results[1].excerpt, /carrier supplement/u);
    assert.equal(hinted.result.checked, 1060);
    assert.equal(plain.result.checked, 1060);
    assert.equal(hinted.result.hinted, 3);
    assert.ok(hinted.first.reads < plain.first.reads / 10);
    const technical = await metrics('ZX-910', mixed, [1055]);
    assert.deepEqual(technical.top, [1055]);
    const legacy = await metrics('"project deadline"', mixed, [1053]);
    assert.deepEqual(legacy.top, [1053]);
    assert.equal(f.aiCalls(), 0);
    const timing = sample => ({
        firstMs: Math.round(sample.first.ms), fullMs: Math.round(sample.full),
        readsToFirst: sample.first.reads, relevantInTopFive: sample.top.length
    });
    t.diagnostic('Synthetic timings and relevant results ' + JSON.stringify({
        withoutHints: timing(plain), withHints: timing(hinted)
    }));
});

test('a session summary reorders only the matching message identity and does not create an unverified result', async () => {
    const f = mailbox();
    const identity = JSON.stringify(['header', 'personal', 'message-222']);
    f.context.SingleMailSessionService = {
        loadSearchSummaries: async () => new Map([
            ['222', { identity, folderId: 'personal/Inbox', topic: 'PL-42' }],
            ['2', { identity, folderId: 'personal/Inbox', topic: 'PL-42' }]
        ])
    };
    const result = await f.search();
    assert.equal(result.hinted, 1);
    assert.equal(f.reads[0], 222);
    assert.deepEqual(Array.from(result.results, hit => hit.id), [222]);
});
