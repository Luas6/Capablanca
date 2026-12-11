const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const { prepararPages } = require('./preparar-pages.cjs');

const slug = 'sindarov-campeon-mundial-ajedrez-2026-gukesh';
const formulario = 'https://script.google.com/macros/s/prueba/exec';

function simularCompilacion(t, base) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'capablanca-pages-'));
  t.after(() => fs.rmSync(tmp, { recursive: true, force: true }));
  fs.writeFileSync(path.join(tmp, 'index.html'), `<!doctype html><html><head><base href="${base}"><link rel="canonical" href="https://capablancasalamanca.es/"></head><body><app-root></app-root></body></html>`);
  return { tmp, leer: archivo => fs.readFileSync(path.join(tmp, archivo), 'utf8') };
}

test('genera un RSS con una entrada por noticia y un index real para cada enlace', t => {
  const { tmp, leer } = simularCompilacion(t, '/');
  const total = prepararPages(tmp);
  const xml = leer('feed.xml');
  const items = [...xml.matchAll(/<item>\s*<title>[^<]+<\/title>\s*<link>([^<]+)<\/link>[\s\S]*?<guid isPermaLink="false">urn:capablanca:noticia:(\d+)<\/guid>\s*<pubDate>([^<]+)<\/pubDate>/g)];
  assert.equal(items.length, total);
  assert.equal(new Set(items.map(item => item[2])).size, total);
  for (const [, enlace, , fecha] of items) {
    const url = new URL(enlace);
    assert.equal(url.origin, 'https://capablancasalamanca.es');
    assert.ok(Number.isFinite(Date.parse(fecha)));
    const articulo = leer(`${url.pathname.slice(1)}/index.html`);
    assert.ok(articulo.includes(`<link rel="canonical" href="${enlace}">`));
    assert.ok(articulo.includes('<app-root></app-root>'));
  }
  assert.match(xml, /https:\/\/capablancasalamanca\.es\/feed\.xml/);
  assert.match(leer('index.html'), /rel="alternate" type="application\/rss\+xml"/);
  assert.doesNotMatch(leer('index.html'), /capablanca-suscripcion/);
});

test('conserva /Capablanca/, valida el formulario y permite reejecutar la generación', t => {
  const { tmp, leer } = simularCompilacion(t, '/Capablanca/');
  assert.throws(() => prepararPages(tmp, 'https://script.google.com.ejemplo.test/macros/s/prueba/exec'), /SUBSCRIPTION_FORM_URL/);
  prepararPages(tmp, formulario);
  prepararPages(tmp, formulario);
  const articulo = leer(`actualidad/${slug}/index.html`);
  assert.match(articulo, /<base href="\/Capablanca\/">/);
  assert.equal([...articulo.matchAll(/name="capablanca-suscripcion"/g)].length, 1);
  assert.ok(articulo.includes(formulario));
  prepararPages(tmp);
  assert.doesNotMatch(leer(`actualidad/${slug}/index.html`), /capablanca-suscripcion/);
});
