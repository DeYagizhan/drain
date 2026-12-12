const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const scripts = [...read('index.html').matchAll(/<script src="([^"]+)"/g)].map(match => match[1]);
const context = vm.createContext({});
const evaluate = source => vm.runInContext(source, context);
const app = read('src/app.js');

test('all scripts parse and the catalog loads in page order', () => {
  for (const file of scripts) {
    const script = new vm.Script(read(file), { filename: file });
    if (file !== './src/app.js') script.runInContext(context);
  }
  assert.equal(evaluate('exercises.length'), 111);
  assert.equal(evaluate('regions.length'), 15);
  assert.equal(evaluate('cardioMedia.length'), 12);
  assert.ok(evaluate('exercises.every((item, i) => item.id === i && muscleIcons[item.region] && item.guide.length >= 2)'));
  const media = evaluate('[...motionData, ...cardioGifs]');
  assert.equal(media.length, 123);
  for (const gif of media) {
    const bytes = Buffer.from(gif, 'base64');
    assert.equal(bytes.subarray(0, 6).toString(), 'GIF89a');
    assert.equal(bytes.at(-1), 59);
  }
});

test('weekly templates use existing IDs and respect rest days', () => {
  evaluate(app.match(/function templateDays\(code\).*/)[0]);
  for (const [code, count] of [['max', 5], ['full', 3], ['split', 4]]) {
    const plan = evaluate('templateDays(' + JSON.stringify(code) + ')');
    assert.equal(plan.length, 7);
    assert.equal(plan.filter(day => day.length).length, count);
    assert.ok(plan.flat().every(([id]) => evaluate('names')[id]));
  }
  assert.ok(!evaluate("templateDays('max')[6].some(([id]) => id === 19)"));
});

test('completion is scoped to the selected day and athlete', () => {
  evaluate(app.slice(app.indexOf('function dayGroups('), app.indexOf('function render(')));
  const groups = context.dayGroups([[1], [2], [3]], [
    { user: 'A', date: '2026-12-08', id: 1 },
    { user: 'B', date: '2026-12-08', id: 2 },
    { user: 'A', date: '2026-12-01', id: 3 }
  ], 'A', '2026-12-08');
  assert.deepEqual(groups.remaining, [[2], [3]]);
  assert.deepEqual(groups.finished, [[1]]);
});

test('offline installation includes every local dependency under a project path', async () => {
  const home = 'https://example.org/drain/';
  const events = {};
  const files = new Map();
  const cache = {
    put: (url, value) => files.set(url, value),
    match: key => files.get(key.url || key),
    addAll: requests => {
      for (const request of requests) {
        assert.ok(request.url.startsWith(home));
        files.set(request.url, new Response(read(request.url.slice(home.length))));
      }
    }
  };
  const worker = {
    URL, Request, Response,
    self: {
      registration: { scope: home }, location: new URL(home),
      addEventListener: (type, handler) => { events[type] = handler; },
      skipWaiting() {}
    },
    caches: { open: async () => cache },
    fetch: async () => new Response(read('index.html'), { headers: { 'Content-Type': 'text/html' } })
  };
  vm.runInNewContext(read('sw.js'), worker);
  let finished;
  events.install({waitUntil: promise => { finished = promise; }});
  await finished;
  for (const file of [...scripts, 'src/styles.css', 'assets/wall.jpg', 'icon.png', 'manifest.webmanifest']) {
    assert.ok(files.has(new URL(file, home).href), file);
  }
  worker.fetch = () => { throw Error('offline'); };
  events.fetch({request: {url: home + 'pazartesi.ics', method: 'GET', mode: 'navigate'},
    respondWith: promise => { finished = promise; }});
  const calendar = await finished;
  assert.match(calendar.headers.get('Content-Type'), /text\/calendar/);
  assert.ok((await calendar.text()).includes('URL:' + home + '?view=weekly'));
});
