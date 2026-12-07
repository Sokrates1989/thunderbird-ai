import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { createContext, loadScript, repositoryRoot } from '../test-support/load-script.mjs';

const page = fs.readFileSync(path.join(repositoryRoot, 'thunderbird-ai/pages/global-dashboard.html'), 'utf8');

/** Model the dashboard panel controls without requiring a Thunderbird profile. */
function panelFixture(search) {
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
        replaceChildren(...nodes) { this.children = nodes; }
        scrollIntoView() {}
        focus() { activeElement = this; }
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
            createElement: tag => new Element(tag)
        },
        InboxSearchService: {
            PAGE_SIZE: 8,
            search,
            async open(hit) {
                opened.push(hit.id);
                return true;
            }
        }
    });
    for (const script of ['locale-en.js', 'locale-de.js', 'constants.js']) {
        loadScript(context, 'thunderbird-ai/config/' + script);
    }
    loadScript(context, 'thunderbird-ai/components/global-dashboard/DashboardInboxChat.js');
    context.I18n.language = 'de';
    const manager = {
        selectedMessageIds: new Set(),
        searchFilters: () => ({ includeRead: false }),
        aiResults: {}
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
    const card = turn.children[4].children[0];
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
