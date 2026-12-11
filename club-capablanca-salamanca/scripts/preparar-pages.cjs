const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');

const sitio = new URL('https://capablancasalamanca.es/');
const servicio = path.join(__dirname, '../src/app/actualidad/noticias.service.ts');
const meses = 'enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split(' ');
const escapar = texto => String(texto).replace(/[&<>"']/g, caracter => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;'
}[caracter]));

function fechaRss(texto) {
  const [, dia, mes, anio] = texto.match(/^(\d{1,2}) de ([a-z]+) de (\d{4})$/) ?? [];
  const indice = meses.indexOf(mes);
  const fecha = new Date(Date.UTC(+anio, indice, +dia));
  if (indice < 0 || fecha.getUTCDate() !== +dia || fecha.getUTCMonth() !== indice) {
    throw new Error(`Fecha de noticia no válida: ${texto}`);
  }
  return fecha.toUTCString();
}

function leerNoticias() {
  // Solo leemos los campos literales del catálogo, sin ejecutar Angular ni duplicar las noticias.
  const archivo = ts.createSourceFile(servicio, fs.readFileSync(servicio, 'utf8'), ts.ScriptTarget.Latest, true);
  const clase = archivo.statements.find(nodo => ts.isClassDeclaration(nodo) && nodo.name?.text === 'NoticiasService');
  const lista = clase?.members.find(nodo => ts.isPropertyDeclaration(nodo) && nodo.name.getText() === 'noticias')?.initializer;
  if (!lista || !ts.isArrayLiteralExpression(lista) || !lista.elements.length) throw new Error('No se encontró el catálogo de noticias.');

  const ids = new Set();
  const slugs = new Set();
  return lista.elements.map(noticia => {
    if (!ts.isObjectLiteralExpression(noticia)) throw new Error('Cada noticia debe ser un objeto literal.');
    const leer = (nombre, esLiteral) => {
      const valor = noticia.properties.find(propiedad => ts.isPropertyAssignment(propiedad) && propiedad.name.getText() === nombre)?.initializer;
      if (!valor || !esLiteral(valor)) throw new Error(`El campo ${nombre} de la noticia debe ser un literal.`);
      return valor.text;
    };
    const id = Number(leer('id', ts.isNumericLiteral));
    const slug = leer('slug', ts.isStringLiteralLike);
    if (!Number.isSafeInteger(id) || id < 1 || ids.has(id)) throw new Error(`ID de noticia inválido o duplicado: ${id}`);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slugs.has(slug)) throw new Error(`Slug inválido o duplicado: ${slug}`);
    ids.add(id);
    slugs.add(slug);
    return {
      id, slug,
      titulo: leer('titulo', ts.isStringLiteralLike),
      extracto: leer('extracto', ts.isStringLiteralLike),
      fecha: fechaRss(leer('fecha', ts.isStringLiteralLike)),
    };
  });
}

function prepararPages(destino, formulario = '') {
  const urlFormulario = formulario.trim();
  if (urlFormulario && !/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(urlFormulario)) {
    throw new Error('SUBSCRIPTION_FORM_URL debe ser la URL pública /exec de Apps Script.');
  }

  const noticias = leerNoticias();
  const feed = new URL('feed.xml', sitio);
  const actualidad = new URL('actualidad/', sitio);
  const items = noticias.map(({ id, slug, titulo, extracto, fecha }) => `    <item>
      <title>${escapar(titulo)}</title>
      <link>${escapar(new URL(slug, actualidad))}</link>
      <description>${escapar(extracto)}</description>
      <guid isPermaLink="false">urn:capablanca:noticia:${id}</guid>
      <pubDate>${fecha}</pubDate>
    </item>`);

  const index = path.join(destino, 'index.html');
  const original = fs.readFileSync(index, 'utf8');
  const etiquetas = [
    '<link rel="alternate" type="application/rss+xml" title="Noticias del Capablanca" href="feed.xml">',
    urlFormulario ? `<meta name="capablanca-suscripcion" content="${escapar(urlFormulario)}">` : '',
  ].filter(Boolean).join('\n');
  // Reemplazar solo las etiquetas que genera este script si se ejecuta dos veces.
  const html = original.replace(/\n?<!-- capablanca-feed -->[\s\S]*?<!-- \/capablanca-feed -->\n?/g, '')
    .replace('</head>', `\n<!-- capablanca-feed -->\n${etiquetas}\n<!-- /capablanca-feed -->\n</head>`);

  fs.writeFileSync(index, html);
  fs.writeFileSync(path.join(destino, '404.html'), html);
  for (const ruta of ['actualidad', ...noticias.map(({ slug }) => `actualidad/${slug}`)]) {
    const directorio = path.join(destino, ruta);
    fs.mkdirSync(directorio, { recursive: true });
    const canonica = escapar(new URL(ruta, sitio));
    fs.writeFileSync(path.join(directorio, 'index.html'), html
      .replace(/(<link rel="canonical" href=")[^"]+"/, `$1${canonica}"`)
      .replace(/(<meta property="og:url" content=")[^"]+"/, `$1${canonica}"`));
  }
  fs.writeFileSync(path.join(destino, 'feed.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Noticias del Club de Ajedrez Capablanca Salamanca</title>
    <link>${escapar(actualidad)}</link>
    <description>Crónicas y noticias del Club de Ajedrez Capablanca Salamanca.</description>
    <language>es-ES</language>
    <atom:link href="${escapar(feed)}" rel="self" type="application/rss+xml" />
${items.join('\n')}
  </channel>
</rss>
`);
  return noticias.length;
}

if (require.main === module) {
  const destino = process.argv[2] || 'dist/club-capablanca-salamanca';
  console.log(`RSS y enlaces directos preparados para ${prepararPages(destino, process.env.SUBSCRIPTION_FORM_URL)} noticias.`);
}

module.exports = { prepararPages };
