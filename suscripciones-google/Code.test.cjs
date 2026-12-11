const assert = require('node:assert/strict');
const { createHmac, randomUUID } = require('node:crypto');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const source = readFileSync(join(__dirname, 'Code.gs'), 'utf8');
const feedUrl = 'https://capablancasalamanca.es/feed.xml';
const alias = 'contacto@webcharra.es';
const webApp = 'https://script.google.com/macros/s/test/exec';
const hour = 3600000;

function item(id, overrides = {}) {
  return {
    guid: `urn:capablanca:noticia:${id}`,
    link: `https://capablancasalamanca.es/actualidad/articulo-${id}`,
    title: `Noticia ${id}`,
    description: `Extracto ${id}`,
    pubDate: 'Sat, 12 Dec 2026 10:00:00 GMT',
    ...overrides
  };
}

function sheet() {
  const rows = [];
  return {
    rows,
    getLastRow() { return rows.findLastIndex(row => row.some(value => value !== '')) + 1; },
    getMaxRows: () => 1000,
    appendRow(row) { rows[this.getLastRow()] = Array.from(row); },
    getRange(first, col, count, width) {
      assert.equal(col, 1);
      return {
        getValues: () => Array.from({ length: count }, (_, n) =>
          Array.from({ length: width }, (_, i) => rows[first - 1 + n]?.[i] ?? '')),
        setValues: values => Array.from(values).forEach((value, i) => { rows[first - 1 + i] = Array.from(value); }),
        clearContent: () => { rows[first - 1] = []; }
      };
    }
  };
}

function harness() {
  let now = Date.parse('2026-12-12T10:00:00Z');
  let lock = false;
  const mail = [];
  const sheets = new Map();
  const properties = new Map([['SPREADSHEET_ID', 'sheet-test'], ['WEB_APP_URL', webApp]]);
  const settings = { feed: [item(1)], code: 200, xml: '<rss version="2.0"/>', alias: [alias], quota: 100, senderError: false, owner: true };
  const context = vm.createContext({
    Date: class extends Date { static now() { return now; } },
    Session: {
      getActiveUser: () => ({ getEmail: () => settings.owner ? 'owner@example.test' : '' }),
      getEffectiveUser: () => ({ getEmail: () => 'owner@example.test' })
    },
    PropertiesService: { getScriptProperties: () => ({
      getProperty: key => properties.get(key) ?? null,
      setProperty: (key, value) => properties.set(key, value)
    }) },
    SpreadsheetApp: {
      openById: id => {
        assert.equal(id, 'sheet-test');
        return { getSheetByName: name => sheets.get(name), insertSheet: name => {
          const created = sheet();
          sheets.set(name, created);
          return created;
        } };
      },
      flush: () => { assert.equal(lock, true); }
    },
    LockService: { getScriptLock: () => ({
      tryLock: () => { assert.equal(lock, false); lock = true; return true; },
      releaseLock: () => { lock = false; }
    }) },
    UrlFetchApp: { fetch: (url, opts) => {
      assert.equal(url, feedUrl);
      assert.equal(opts.followRedirects, false);
      return { getResponseCode: () => settings.code, getContentText: () => settings.xml };
    } },
    XmlService: { parse: () => ({ getRootElement: () => ({
      getName: () => 'rss',
      getAttribute: name => name === 'version' ? { getValue: () => '2.0' } : null,
      getChildren: name => name === 'channel' ? [{
        getChildren: name => name === 'item' ? settings.feed.map(fields => ({
          getChildren: key => Object.hasOwn(fields, key) ? [{ getText: () => fields[key] }] : []
        })) : []
      }] : []
    }) }) },
    Utilities: {
      getUuid: randomUUID,
      computeHmacSha256Signature: (value, secret) => Array.from(createHmac('sha256', secret).update(value).digest())
    },
    GmailApp: {
      getAliases: () => settings.alias,
      sendEmail: (to, subject, body, options) => {
        assert.equal(lock, true);
        if (settings.senderError) throw new Error('test delivery failure');
        mail.push({ to, subject, body, options });
      }
    },
    MailApp: { getRemainingDailyQuota: () => settings.quota },
    HtmlService: { createHtmlOutput: html => ({ setTitle() { return this; }, addMetaTag: () => html }) }
  });
  vm.runInContext(source, context);
  return {
    settings, mail, properties,
    rows: name => sheets.get(name)?.rows ?? [],
    tick: ms => { now += ms; },
    init: () => context.inicializarLineaBase(),
    run: () => context.ejecutarResumenAhora(),
    get: parameter => context.doGet({ parameter }),
    post: parameter => context.doPost({ parameter }),
    signup: email => context.doPost({ parameter: { action: 'alta', email } })
  };
}

function link(mail) {
  const url = new URL(mail.body.match(/https:\/\/script\.google\.com\/\S+/)[0]);
  assert.equal(url.origin + url.pathname, webApp);
  return Object.fromEntries(url.searchParams);
}

test('requires explicit successful baseline and does not send existing items', () => {
  const h = harness();
  assert.throws(h.run, /línea base/);
  h.signup('lector@example.test');
  assert.equal(h.mail.length, 0);
  h.settings.feed = [];
  assert.throws(h.init, /vacío/);
  assert.equal(h.properties.has('BASELINE_V1'), false);
  h.settings.feed = [item(1)];
  h.settings.owner = false;
  assert.throws(h.init, /propietario/);
  h.settings.owner = true;
  assert.equal(h.init(), 1);
  assert.throws(h.init, /ya está/);
  h.run();
  assert.equal(h.mail.length, 0);
});

test('GET only renders; double opt-in skips unseen-at-trigger backlog; digest escapes and deduplicates by GUID', () => {
  const h = harness();
  h.init();
  assert.match(h.get({}), /<form method="post"/);
  assert.equal(h.rows('Suscripciones').length, 1);
  assert.match(h.signup(' LECTOR@example.test '), /Si podemos tramitar/);
  assert.equal(h.mail[0].to, 'lector@example.test');
  assert.equal(h.mail[0].options.from, alias);
  const confirm = link(h.mail[0]);
  assert.match(h.get(confirm), /Confirmar suscripción/);
  assert.equal(h.rows('Suscripciones')[1][2], 'pendiente');
  h.settings.feed = [item(2), item(1)];
  assert.match(h.post(confirm), /está confirmada/);
  assert.equal(h.rows('Suscripciones')[1][4], 2);
  h.run();
  assert.equal(h.mail.length, 1);

  h.settings.feed = [item(3, { title: '<script>nuevo</script>', description: '<img src=x>' }), item(2, { title: 'editado' }), item(1)];
  h.run();
  assert.equal(h.mail.length, 2);
  assert.equal(h.mail[1].options.from, alias);
  assert.match(h.mail[1].options.htmlBody, /&lt;script&gt;nuevo/);
  assert.match(h.mail[1].options.htmlBody, /&lt;img src=x&gt;/);
  assert.doesNotMatch(h.mail[1].body, /Noticia 1|editado/);
  h.run();
  assert.equal(h.mail.length, 2);
  const baja = link(h.mail[1]);
  assert.match(h.post({ ...confirm, action: 'baja' }), /no es válido/);
  assert.match(h.get(baja), /Confirmar baja/);
  assert.equal(h.rows('Suscripciones')[1][2], 'activa');
  h.settings.code = 503;
  h.settings.alias = [];
  assert.match(h.post(baja), /Ya no recibirás/);
  assert.match(h.post(baja), /Ya no recibirás/);
  assert.deepEqual(h.rows('Suscripciones')[1], []);
  assert.match(h.post(confirm), /no es válido/);
  h.settings.code = 200;
  h.settings.alias = [alias];
  h.settings.feed.unshift(item(4));
  h.run();
  assert.equal(h.mail.length, 2);
});

test('quota and failed send preserve cursors, and the alias is never optional', () => {
  const h = harness();
  h.init();
  h.settings.alias = ['other@example.test'];
  h.signup('one@example.test');
  assert.equal(h.mail.length, 0);
  h.settings.alias = [alias];
  h.signup('one@example.test');
  h.post(link(h.mail[0]));
  h.signup('two@example.test');
  h.post(link(h.mail[1]));
  h.settings.feed = [item(2), item(1)];
  h.settings.quota = 0;
  h.run();
  assert.equal(h.mail.length, 2);
  h.settings.quota = 100;
  h.settings.alias = [];
  assert.throws(h.run, /alias/);
  h.settings.alias = [alias];
  h.settings.senderError = true;
  assert.throws(h.run, /se conserva el cursor/i);
  assert.equal(h.rows('Suscripciones')[1][4], 1);
  assert.equal(h.rows('Suscripciones')[2][4], 1);
  h.settings.senderError = false;
  // The pending article must remain deliverable even after disappearing from the feed.
  h.settings.feed = [item(1)];
  h.run();
  assert.deepEqual(h.mail.slice(2).map(m => m.to), ['one@example.test', 'two@example.test']);
  h.run();
  assert.equal(h.mail.length, 4);
  assert.equal(JSON.parse(h.properties.get('MAIL_ATTEMPTS_V1')).length, 5);
});

test('resend cooldown, Gmail mailbox grouping, daily confirmation cap and pending expiry', () => {
  const h = harness();
  h.init();
  h.signup('reader@gmail.com');
  const original = link(h.mail[0]);
  h.signup('re.ader+tag@googlemail.com');
  assert.equal(h.mail.length, 1);
  h.tick(12 * hour);
  h.signup('re.ader+tag@googlemail.com');
  assert.equal(h.mail.length, 2);
  assert.match(h.post(original), /no es válido/);
  const latest = link(h.mail[1]);
  for (let n = 0; n < 20; n++) h.signup(`reader${n}@example.test`);
  assert.equal(h.mail.length, 12);
  h.signup('=bad@example.test');
  assert.equal(h.mail.length, 12);
  h.tick(48 * hour);
  assert.match(h.post(latest), /caducado/);
  h.settings.code = 503;
  assert.throws(h.run, /HTTP 200/);
  assert.ok(h.rows('Suscripciones').slice(1).every(row => row.length === 0));
});

test('a partially sent batch resumes at the remaining recipient after the shared cap rolls over', () => {
  const h = harness();
  h.init();
  h.signup('one@example.test');
  h.signup('two@example.test');
  h.post(link(h.mail[0]));
  h.post(link(h.mail[1]));
  const attempts = JSON.parse(h.properties.get('MAIL_ATTEMPTS_V1'));
  const timestamp = attempts[0][0];
  while (attempts.length < 74) attempts.push([timestamp, 'd']);
  h.properties.set('MAIL_ATTEMPTS_V1', JSON.stringify(attempts));
  h.settings.feed.unshift(item(2));
  h.run();
  h.run();
  assert.deepEqual(h.mail.slice(2).map(m => m.to), ['one@example.test']);
  assert.equal(h.rows('Suscripciones')[1][4], 2);
  assert.equal(h.rows('Suscripciones')[2][4], 1);
  h.tick(24 * hour);
  h.run();
  assert.deepEqual(h.mail.slice(2).map(m => m.to), ['one@example.test', 'two@example.test']);
  assert.equal(h.rows('Suscripciones')[2][4], 2);
});

test('rejects hostile/noncanonical RSS and leaves failed activation pending for retry', () => {
  const h = harness();
  for (const bad of [
    item(1, { link: 'https://capablancasalamanca.es.evil.test/actualidad/articulo-1' }),
    item(1, { link: 'https://capablancasalamanca.es/actualidad/articulo-1?next=no' }),
    item(1, { guid: 'https://capablancasalamanca.es/actualidad/articulo-1' })
  ]) {
    h.settings.feed = [bad];
    assert.throws(h.init, /RSS inválido/);
    assert.equal(h.properties.has('BASELINE_V1'), false);
  }
  h.settings.feed = [item(1), item(1)];
  assert.throws(h.init, /GUID repetido/);
  h.settings.feed = [item(1)];
  h.settings.xml = '<!DOCTYPE rss SYSTEM "https://example.test/evil">';
  assert.throws(h.init, /no permitido/);
  h.settings.xml = '<rss version="2.0"/>';
  h.init();
  h.signup('reader@example.test');
  const confirm = link(h.mail[0]);
  h.settings.code = 301;
  assert.match(h.post(confirm), /Inténtalo más tarde/);
  assert.equal(h.rows('Suscripciones')[1][2], 'pendiente');
  h.settings.code = 200;
  assert.match(h.post(confirm), /está confirmada/);
});
