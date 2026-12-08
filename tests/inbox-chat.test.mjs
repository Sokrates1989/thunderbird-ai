import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { createContext, loadScript, repositoryRoot } from '../test-support/load-script.mjs';

const page = fs.readFileSync(path.join(repositoryRoot, 'thunderbird-ai/pages/global-dashboard.html'), 'utf8');

/** Model the dashboard panel controls without requiring a Thunderbird profile. */
function panelFixture(search, extras = {}) {
    let activeElement;
    class Element {
        constructor(tag) {
            this.tag = tag;
            this.listeners = new Map();
            this.attributes = new Map();
            this.children = [];
            this.value = '';
            this.textContent = '';
            this.scrollTop = 0;
            this.isConnected = true;
            const classes = new Set();
            this.classList = {
                toggle(name, force = !classes.has(name)) {
                    if (force) {
                        classes.add(name);
                    } else {
                        classes.delete(name);
                    }
                    return force;
                }
            };
        }

        addEventListener(type, handler) { this.listeners.set(type, handler); }
        emit(type, payload = {}) { return this.listeners.get(type)?.(payload); }
        setAttribute(name, value) { this.attributes.set(name, value); }
        append(...nodes) { this.children.push(...nodes); }
        prepend(...nodes) { this.children.unshift(...nodes); }
        replaceChildren(...nodes) { this.children = nodes; }
        scrollIntoView() {}
        focus() { activeElement = this; }
        remove() { this.isConnected = false; }
        querySelectorAll() { return []; }
        querySelector() { return this.children.find(node => node.tag === 'button'); }
    }

    const nodes = Object.fromEntries([...page.matchAll(/id="inboxChat(\w+)"/gu)]
        .map(([, name]) => [name, new Element(name)]));
    const selectionOption = new Element('option');
    nodes.Panel.hidden = true;
    nodes.Scope.value = 'all';
    nodes.Scope.selectedOptions = [{ textContent: 'Alle Posteingänge' }];
    nodes.Scope.querySelector = () => selectionOption;
    let formSubmissions = 0;
    nodes.Form.requestSubmit = () => { formSubmissions += 1; };
    const pageEvents = new Map();
    const opened = [];
    const context = createContext({
        addEventListener: (type, callback) => pageEvents.set(type, callback),
        document: {
            getElementById: id => nodes[id.replace(/^inboxChat/u, '')],
            get activeElement() { return activeElement; },
            createElement: tag => new Element(tag),
            createTextNode: text => ({ textContent: text })
        },
        InboxSearchService: {
            PAGE_SIZE: 8,
            search,
            async open(hit) {
                opened.push(hit.id);
                return true;
            },
            ...extras.search
        },
        browser: extras.browser,
        confirm: extras.confirm,
        scrollTo: extras.scrollTo,
        scrollX: 0,
        scrollY: 123
    });
    for (const script of ['locale-en.js', 'locale-de.js', 'constants.js']) {
        loadScript(context, 'thunderbird-ai/config/' + script);
    }
    loadScript(context, 'common/utils/message.js');
    loadScript(context, 'common/utils/inbox-chat-protocol.js');
    for (const script of ['InboxChatAnswers', 'InboxChatSources', 'InboxChatPreparation', 'DashboardInboxChat']) {
        loadScript(context, 'thunderbird-ai/components/global-dashboard/' + script + '.js');
    }
    context.I18n.language = 'de';
    const manager = {
        selectedMessageIds: new Set(),
        searchFilters: () => ({ includeRead: false }),
        aiResults: {},
        ...extras.manager
    };
    const chat = new context.DashboardInboxChat(manager);
    chat.initialize();
    return {
        chat, context, manager, nodes, selectionOption, opened,
        active: () => activeElement, formSubmissions: () => formSubmissions, pageEvents
    };
}

const oneHit = {
    id: 501,
    subject: '<img src=secret>',
    excerpt: '<script>Reference PL-42</script>',
    author: 'News',
    accountName: 'Work',
    timestamp: Date.UTC(2025, 0, 1)
};
const coverage = { total: 220, checked: 220, matches: 1, unavailable: 0, failedAccounts: 0, results: [oneHit] };
const verifiableHit = {
    ...oneHit,
    accountId: 'work',
    message: { id: oneHit.id, folder: { id: 'inbox', accountId: 'work' }, headerMessageId: 'fixture@example.test' }
};
const withEvidence = { ...coverage, results: [verifiableHit] };

test('opens, expands, collapses and hides the launcher with keyboard focus restored', () => {
    const f = panelFixture(async () => coverage);
    f.nodes.Bubble.emit('click');
    assert.equal(f.nodes.Panel.hidden, false);
    assert.equal(f.nodes.Entry.attributes.get('aria-expanded'), 'true');
    assert.equal(f.active(), f.nodes.Input);
    f.nodes.Expand.emit('click');
    assert.equal(f.nodes.Expand.attributes.get('aria-pressed'), 'true');
    f.nodes.Input.emit('keydown', { key: 'Enter', shiftKey: true });
    f.nodes.Input.emit('keydown', { key: 'Enter', isComposing: true });
    f.nodes.Input.emit('keydown', { key: 'Enter', preventDefault() {} });
    assert.equal(f.formSubmissions(), 1);
    f.nodes.Panel.emit('keydown', { key: 'Escape', preventDefault() {} });
    assert.equal(f.nodes.Panel.hidden, true);
    assert.equal(f.active(), f.nodes.Bubble);
    f.nodes.Hide.emit('click');
    assert.equal(f.nodes.Launcher.hidden, true);
    assert.equal(f.active(), f.nodes.Entry);
    f.nodes.Entry.emit('click');
    assert.equal(f.nodes.Panel.hidden, false);
});

test('renders original message text safely and retains a transcript across panel collapse', async () => {
    const f = panelFixture(async () => coverage);
    assert.equal(f.selectionOption.disabled, true);
    f.manager.selectedMessageIds.add(501);
    f.chat.syncControls();
    assert.equal(f.selectionOption.disabled, false);
    f.nodes.Bubble.emit('click');
    f.nodes.Input.value = 'PL-42';
    await f.chat.submit();
    const turn = f.nodes.Turns.children[0];
    assert.match(turn.children[2].textContent, /220 von 220/u);
    const card = turn.children[5].children[0];
    assert.equal(card.children[0].textContent, oneHit.subject);
    assert.equal(card.children[2].textContent, oneHit.excerpt);
    await card.children[3].emit('click');
    assert.deepEqual(f.opened, [501]);
    f.nodes.Close.emit('click');
    f.nodes.Bubble.emit('click');
    assert.equal(f.nodes.Turns.children[0], turn);
});

test('scope changes cancel in-flight mail reads and discard late updates', async () => {
    let complete;
    let seenSignal;
    const f = panelFixture(({ signal }) => {
        seenSignal = signal;
        return new Promise(resolve => { complete = resolve; });
    });
    f.nodes.Entry.emit('click');
    f.nodes.Input.value = 'PL-42';
    const running = f.chat.submit();
    assert.equal(f.nodes.Stop.hidden, false);
    f.nodes.Scope.value = 'filters';
    f.nodes.Scope.emit('change');
    assert.equal(seenSignal.aborted, true);
    complete(coverage);
    await running;
    assert.equal(f.nodes.Turns.children.length, 0);
    assert.equal(f.nodes.Send.disabled, false);
});

test('provides paired German and English strings for every inbox chat label and placeholder', () => {
    const { context } = panelFixture(async () => coverage);
    const { en, de } = context.LOCALE_MESSAGES;
    const keys = catalog => Object.keys(catalog).filter(key => key.startsWith('inboxChat')).sort();
    assert.deepEqual(keys(en), keys(de));
    for (const [, key] of page.matchAll(/(?:data-i18n(?:-[\w-]+)?|data-inbox-chat-starter)="(inboxChat\w+)"/gu)) {
        assert.ok(en[key] && de[key], key);
    }
    const placeholders = value => [...value.matchAll(/\{\w+\}/gu)].map(match => match[0]).sort();
    for (const key of keys(en)) {
        assert.deepEqual(placeholders(en[key]), placeholders(de[key]), key);
    }
});

/** Drive the UI port without opening a network connection. */
function answerFixture(extras = {}) {
    let receive;
    let disconnected;
    let storageChanged;
    const sent = [];
    const port = {
        onMessage: { addListener: listener => { receive = listener; } },
        onDisconnect: { addListener: listener => { disconnected = listener; } },
        postMessage: message => sent.push(message),
        disconnect() {
            this.closed = true;
            disconnected?.();
        }
    };
    const f = panelFixture(async () => withEvidence, {
        ...extras,
        browser: {
            runtime: { connect: ({ name }) => {
                assert.equal(name, 'inbox-chat-answer');
                return port;
            } },
            storage: { onChanged: { addListener: listener => { storageChanged = listener; } } }
        }
    });
    const prepareTurn = async () => {
        f.nodes.Entry.emit('click');
        f.nodes.Input.value = 'Find the revised deadline';
        await f.chat.submit();
        const turn = f.chat.turns.at(-1);
        turn.answerHost.children[0].emit('click');
        receive({ type: 'ready', provider: 'openai', model: 'test-chat' });
        return turn;
    };
    return {
        ...f, prepareTurn, port, sent,
        receive: value => receive(value),
        changeProvider: () => storageChanged({ aiProvider: { oldValue: 'openai', newValue: 'mistral' } }, 'local')
    };
}

test('requires explicit consent, renders plain cited text and opens the matching local card', async () => {
    const f = answerFixture();
    const turn = await f.prepareTurn();
    assert.equal(f.sent.length, 0);
    assert.match(turn.answerHost.children[0].textContent, /OpenAI/);
    assert.match(turn.answerHost.children[0].textContent, /Alle Posteingänge/);
    turn.answerHost.children[2].emit('click');
    assert.equal(f.sent.length, 1);
    assert.equal(f.sent[0].payload.sources[0].id, verifiableHit.id);
    assert.equal(f.sent[0].payload.sources[0].excerpt, verifiableHit.excerpt);
    f.receive({ type: 'answer', result: { text: '<img src=secret> [S1]', citations: [0] } });
    const [answer] = turn.answerHost.children;
    assert.equal(answer.children[0].textContent, '<img src=secret> ');
    answer.children[1].emit('click');
    assert.equal(f.active(), turn.cards.get(verifiableHit.id));
    assert.equal(f.port.closed, true);
});

test('keeps local results after a provider failure and cancels outstanding approval on a provider change', async () => {
    const f = answerFixture();
    const turn = await f.prepareTurn();
    turn.answerHost.children[2].emit('click');
    f.receive({ type: 'error', reason: 'invalidAnswer' });
    assert.match(turn.answerHost.children[0].textContent, /gültigen Quellen/);
    assert.equal(turn.sources.children.length, 1);
    assert.equal(f.port.closed, true);
    turn.answerHost.children[1].emit('click');
    f.receive({ type: 'ready', provider: 'openai' });
    f.changeProvider();
    assert.equal(f.nodes.Turns.children.length, 0);
    assert.equal(f.port.closed, true);
    assert.equal(f.sent.length, 1);
});

test('a follow-up reuses the cited evidence and previous question only in the same scope', async () => {
    const followUps = [];
    const f = answerFixture({
        search: {
            async followUp(options, hits) {
                followUps.push({ scope: options.scope, hits: Array.from(hits, hit => hit.id) });
                return withEvidence;
            }
        }
    });
    const first = await f.prepareTurn();
    first.answerHost.children[2].emit('click');
    f.receive({ type: 'answer', result: { text: '18 May', citations: [0] } });
    const follow = first.answerHost.children.at(-1);
    follow.emit('click');
    f.nodes.Input.value = 'Which was the newer one?';
    await f.chat.submit();
    assert.deepEqual(followUps, [{ scope: 'all', hits: [verifiableHit.id] }]);
    assert.equal(f.chat.turns.at(-1).previousQuestion, 'Find the revised deadline');
    f.nodes.Scope.value = 'filters';
    f.nodes.Scope.emit('change');
    f.nodes.Input.value = 'Which was the newer one?';
    await f.chat.submit();
    assert.equal(followUps.length, 1);
    assert.equal(f.chat.turns.at(-1).previousQuestion, '');
});

test('shows an off-screen result in a temporary dashboard card without changing the displayed selection', async () => {
    const inserted = [];
    const scrolled = [];
    const actions = [];
    const accounts = {
        scrollTop: 35,
        querySelector: () => null,
        before: element => inserted.push(element)
    };
    const f = answerFixture({
        search: { current: async () => ({ id: verifiableHit.id }) },
        manager: {
            elements: { accounts },
            selectedMessageIds: new Set([11]),
            async openMessageWorkspace(message, mode) { actions.push([message.id, mode]); }
        },
        scrollTo: (...point) => scrolled.push(point)
    });
    f.nodes.Bubble.emit('click');
    f.nodes.Input.value = 'PL-42';
    await f.chat.submit();
    const card = f.chat.turns.at(-1).cards.get(verifiableHit.id);
    const actionsRow = card.children[4];
    const show = actionsRow.children[1];
    await show.emit('click');
    assert.equal(inserted.length, 1);
    assert.equal(f.nodes.Panel.hidden, true);
    const [section] = inserted;
    assert.equal(section.children[0].textContent, 'Treffer im Posteingangs-Chat');
    const temporaryActions = section.children[2].children[0].children[4];
    assert.deepEqual(actions, []);
    await temporaryActions.children.at(-1).emit('click');
    assert.deepEqual(actions, [[verifiableHit.id, 'chat']]);
    accounts.scrollTop = 999;
    section.children[1].emit('click');
    assert.equal(section.isConnected, false);
    assert.deepEqual(scrolled, [[0, 123]]);
    assert.equal(accounts.scrollTop, 35);
    assert.deepEqual([...f.manager.selectedMessageIds], [11]);
    assert.equal(f.active(), show);
});

test('preparation remains optional and shows the selected provider and count before analysis', async () => {
    const confirmations = [];
    const runs = [];
    const mailbox = { ...withEvidence, total: 220, hinted: 2 };
    const f = panelFixture(async () => mailbox, {
        browser: { storage: { local: { get: async () => ({ aiProvider: 'custom' }) } } },
        confirm: message => {
            confirmations.push(message);
            return confirmations.length === 2;
        },
        manager: {
            selectedMessageIds: new Set([11]),
            analysisController: {
                createPlan(ids) { return { messageIds: Array.from(ids), selectedCount: ids.size }; },
                async execute(plan) { runs.push(plan); }
            }
        }
    });
    f.nodes.Bubble.emit('click');
    f.nodes.Input.value = 'PL-42';
    await f.chat.submit();
    assert.equal(f.nodes.PrepTip.hidden, false);
    assert.match(f.nodes.PrepCoverage.textContent, /2 von 220/u);
    assert.deepEqual(runs, []);
    f.nodes.PrepAnalyze.emit('click');
    await new Promise(resolve => setImmediate(resolve));
    assert.equal(runs.length, 0);
    assert.match(confirmations[0], /1 unbewertete E-Mails/u);
    assert.match(confirmations[0], /Endpunkt/u);
    f.nodes.PrepAnalyze.emit('click');
    await new Promise(resolve => setImmediate(resolve));
    assert.deepEqual(runs[0].messageIds, [11]);
    assert.equal(runs[0].expectedProvider, 'custom');
});
