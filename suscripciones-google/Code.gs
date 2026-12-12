const NEWS = Object.freeze({
  feed: 'https://capablancasalamanca.es/feed.xml',
  alias: 'contacto@webcharra.es',
  day: 24 * 60 * 60 * 1000,
  pendingDays: 2,
  resendHours: 12,
  confirmsPerDay: 12,
  attemptsPerDay: 75,
  itemsPerDigest: 25,
  digestRuntimeMs: 4 * 60 * 1000
});

const SUB_HEADERS = ['email', 'id', 'estado', 'solicitado_ms', 'cursor'];
const ITEM_HEADERS = ['articulo_json'];
const ITEM_GUID = /^urn:capablanca:noticia:[0-9]+$/;
const ARTICLE_URL = /^https:\/\/capablancasalamanca\.es\/actualidad\/[a-z0-9]+(?:-[a-z0-9]+)*\/?$/;
const WEB_APP_URL = /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/;
const ROW_ID = /^[a-f0-9-]{36}$/;
const TOKEN = /^[a-f0-9-]{36}\.[a-f0-9]{64}$/;
const SIGNUP_REPLY = 'Si podemos tramitar la solicitud, recibirás un correo para confirmar el alta. Revisa también el correo no deseado.';

function doGet(e) {
  return webPage_(e, false);
}

function doPost(e) {
  return webPage_(e, true);
}

function webPage_(e, apply) {
  try {
    const params = e && e.parameter || {};
    const action = params.action || (apply ? '' : 'alta');
    const config = config_();
    if (action === 'alta') {
      if (!apply) return page_(signupForm_(config.url));
      const email = normalizeEmail_(params.email);
      if (email) requestSignup_(config, email);
      return message_(SIGNUP_REPLY);
    }
    if ((action === 'confirmar' || action === 'baja') && TOKEN.test(params.token || '')) {
      if (!apply) return page_(tokenForm_(config.url, action, params.token));
      const valid = applyToken_(config, action, params.token);
      if (!valid) return message_('El enlace no es válido o ha caducado.');
      return message_(action === 'confirmar' ? 'Tu suscripción está confirmada.' : 'Ya no recibirás el resumen.');
    }
    return message_('El enlace no es válido o ha caducado.');
  } catch (_) {
    return message_('No hemos podido completar la solicitud. Inténtalo más tarde.');
  }
}

// Run explicitly from the editor, AFTER publishing and checking the RSS feed.
function inicializarLineaBase() {
  requireOwner_();
  const config = config_();
  return locked_(() => {
    if (config.props.getProperty('BASELINE_V1') !== null) {
      throw new Error('La línea base ya está inicializada; no se ha modificado.');
    }
    alias_();
    const articles = fetchFeed_();
    const state = openState_(config, false, true);
    if (state.subs.getLastRow() !== 1) throw new Error('La hoja de suscripciones inicial debe estar vacía.');
    if (!config.props.getProperty('TOKEN_SECRET')) {
      config.props.setProperty('TOKEN_SECRET', Utilities.getUuid() + Utilities.getUuid());
    }
    const ledger = appendUnseen_(state.items, articles);
    SpreadsheetApp.flush();
    config.props.setProperty('BASELINE_V1', JSON.stringify([config.sheetId, ledger.length]));
    return ledger.length;
  });
}

function instalarDisparadorDiario() {
  requireOwner_();
  return locked_(() => {
    openState_(config_(), true);
    alias_();
    if (!ScriptApp.getProjectTriggers().some(t => t.getHandlerFunction() === 'enviarResumenDiario_')) {
      ScriptApp.newTrigger('enviarResumenDiario_').timeBased().everyDays(1)
        .atHour(9).inTimezone('Europe/Madrid').create();
    }
  });
}

function ejecutarResumenAhora() {
  requireOwner_();
  enviarResumenDiario_();
}

function requireOwner_() {
  const active = Session.getActiveUser().getEmail();
  const effective = Session.getEffectiveUser().getEmail();
  if (!active || active !== effective) throw new Error('Ejecuta esta operación desde el editor como propietario.');
}

function config_() {
  const props = PropertiesService.getScriptProperties();
  const sheetId = props.getProperty('SPREADSHEET_ID') || '';
  const url = props.getProperty('WEB_APP_URL') || '';
  if (!/^[A-Za-z0-9_-]+$/.test(sheetId) || !WEB_APP_URL.test(url)) {
    throw new Error('Configura SPREADSHEET_ID y WEB_APP_URL (/exec).');
  }
  return { props, sheetId, url };
}

function openState_(config, ready, create) {
  const rawBaseline = config.props.getProperty('BASELINE_V1');
  const baseline = ready && rawBaseline !== null ? JSON.parse(rawBaseline) : null;
  const secret = config.props.getProperty('TOKEN_SECRET');
  if (ready && (!Array.isArray(baseline) || baseline[0] !== config.sheetId ||
      !Number.isSafeInteger(baseline[1]) || baseline[1] < 1 || !secret)) {
    throw new Error('Inicializa explícitamente la línea base antes de activar los envíos.');
  }
  const book = SpreadsheetApp.openById(config.sheetId);
  const subs = sheet_(book, 'Suscripciones', SUB_HEADERS, create);
  const items = sheet_(book, 'Articulos', ITEM_HEADERS, create);
  if (ready && items.getLastRow() - 1 < baseline[1]) throw new Error('El registro de artículos está incompleto.');
  return { subs, items, secret };
}

function sheet_(book, name, headers, create) {
  let sheet = book.getSheetByName(name);
  if (!sheet && create) sheet = book.insertSheet(name);
  if (!sheet) throw new Error('Falta una hoja del boletín.');
  const range = sheet.getRange(1, 1, 1, headers.length);
  if (create && !sheet.getLastRow()) range.setValues([headers]);
  if (range.getValues()[0].some((value, i) => value !== headers[i])) {
    throw new Error('Las cabeceras de una hoja del boletín no coinciden.');
  }
  return sheet;
}

function locked_(work) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) throw new Error('Boletín ocupado; reintenta más tarde.');
  try {
    return work();
  } finally {
    try { SpreadsheetApp.flush(); } finally { lock.releaseLock(); }
  }
}

function fetchFeed_() {
  const response = UrlFetchApp.fetch(NEWS.feed, { followRedirects: false, muteHttpExceptions: true });
  if (response.getResponseCode() !== 200) throw new Error('El RSS canónico no devolvió HTTP 200.');
  const articles = parseFeed_(response.getContentText('UTF-8'));
  // The club already has news; an empty feed is not a reliable activation snapshot.
  if (!articles.length) throw new Error('El RSS está vacío.');
  return articles;
}

function parseFeed_(xml) {
  if (xml.length > 2000000 || /<!\s*(?:DOCTYPE|ENTITY)\b/i.test(xml)) throw new Error('RSS no permitido.');
  const root = XmlService.parse(xml).getRootElement();
  const version = root.getAttribute('version');
  const channels = root.getChildren('channel');
  if (root.getName() !== 'rss' || !version || version.getValue() !== '2.0' || channels.length !== 1) {
    throw new Error('Se esperaba un canal RSS 2.0.');
  }
  const ids = new Set();
  return channels[0].getChildren('item').map(item => {
    const field = name => {
      const nodes = item.getChildren(name);
      if (nodes.length !== 1) throw new Error('Falta un campo único en un artículo RSS.');
      return nodes[0].getText().trim();
    };
    const guid = field('guid');
    const url = field('link');
    const title = field('title');
    const description = field('description');
    const date = Date.parse(field('pubDate'));
    if (!ITEM_GUID.test(guid) || !ARTICLE_URL.test(url) || !title || !Number.isFinite(date) || ids.has(guid)) {
      throw new Error('Artículo RSS inválido o GUID repetido.');
    }
    ids.add(guid);
    return { guid, url, title: title.slice(0, 300), description: description.slice(0, 600) };
  });
}

function sheetRows_(sheet, width) {
  const count = sheet.getLastRow() - 1;
  return count > 0 ? sheet.getRange(2, 1, count, width).getValues() : [];
}

// Append-only: the number of item rows is a monotonic cursor. Never sort/delete these rows.
function appendUnseen_(sheet, newestFirst) {
  const seen = new Set();
  const ledger = sheetRows_(sheet, 1).map(row => {
    const item = JSON.parse(row[0]);
    if (!item || !ITEM_GUID.test(item.guid) || !ARTICLE_URL.test(item.url) ||
        typeof item.title !== 'string' || typeof item.description !== 'string' || seen.has(item.guid)) {
      throw new Error('El registro de artículos está dañado.');
    }
    seen.add(item.guid);
    return item;
  });
  const fresh = newestFirst.slice().reverse().filter(item => !seen.has(item.guid));
  if (fresh.length) {
    const start = ledger.length + 2;
    const needed = start + fresh.length - 1 - sheet.getMaxRows();
    if (needed > 0) sheet.insertRowsAfter(sheet.getMaxRows(), needed);
    sheet.getRange(start, 1, fresh.length, 1).setValues(fresh.map(item => [JSON.stringify(item)]));
  }
  return ledger.concat(fresh);
}

function normalizeEmail_(input) {
  if (typeof input !== 'string' || input.length > 320) return '';
  const email = input.trim().toLowerCase();
  const match = /^([a-z0-9][a-z0-9_+.%'-]*)@([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+)$/.exec(email);
  if (!match || email.length > 254 || match[1].length > 64 || match[1].endsWith('.') || match[1].includes('..')) return '';
  return email;
}

function signupKey_(email) {
  const [local, domain] = email.split('@');
  // Gmail consumer aliases share a mailbox. Do not rewrite domains with unknown rules.
  if (domain === 'gmail.com' || domain === 'googlemail.com') {
    return local.split('+')[0].replace(/\./g, '') + '@gmail.com';
  }
  return email;
}

function token_(secret, action, id) {
  if (!secret || !ROW_ID.test(id)) throw new Error('Identificador no válido.');
  const hash = Utilities.computeHmacSha256Signature(action + ':' + id, secret)
    .map(byte => (byte & 255).toString(16).padStart(2, '0')).join('');
  return id + '.' + hash;
}

function equalToken_(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function alias_() {
  const alias = GmailApp.getAliases().find(value => value.toLowerCase() === NEWS.alias);
  if (!alias) throw new Error('El alias obligatorio no está disponible en Gmail. No se enviará correo.');
  return alias;
}

// Called only under the script lock. Reserve BEFORE calling Gmail (including failures).
function reserveAttempt_(props, kind, now) {
  const raw = props.getProperty('MAIL_ATTEMPTS_V1');
  const attempts = raw === null ? [] : JSON.parse(raw);
  if (!Array.isArray(attempts) || attempts.some(entry => !Array.isArray(entry) ||
      !Number.isSafeInteger(entry[0]) || !['c', 'd'].includes(entry[1]))) {
    throw new Error('El registro de cuota no es válido.');
  }
  const recent = attempts.filter(entry => entry[0] > now - NEWS.day);
  if (recent.length >= NEWS.attemptsPerDay ||
      (kind === 'c' && recent.filter(entry => entry[1] === 'c').length >= NEWS.confirmsPerDay) ||
      MailApp.getRemainingDailyQuota() <= 0) return false;
  recent.push([now, kind]);
  props.setProperty('MAIL_ATTEMPTS_V1', JSON.stringify(recent));
  return true;
}

function requestSignup_(config, email) {
  locked_(() => {
    const state = openState_(config, true);
    const now = Date.now();
    const key = signupKey_(email);
    const rows = sheetRows_(state.subs, SUB_HEADERS.length);
    const index = rows.findIndex(row => row[0] && signupKey_(row[0]) === key);
    if (index >= 0 && (rows[index][2] !== 'pendiente' ||
        now - rows[index][3] < NEWS.resendHours * NEWS.day / 24)) return;
    const id = Utilities.getUuid();
    const url = actionUrl_(config.url, 'confirmar', token_(state.secret, 'confirmar', id));
    const from = alias_();
    if (!reserveAttempt_(config.props, 'c', now)) return;
    const row = [email, id, 'pendiente', now, ''];
    if (index < 0) state.subs.appendRow(row);
    else state.subs.getRange(index + 2, 1, 1, SUB_HEADERS.length).setValues([row]);
    SpreadsheetApp.flush();
    // Keep the cooldown even if Gmail throws. Do not expose delivery/registration status.
    try {
      send_(email, 'Confirma tu suscripción · Club Capablanca',
        'Has solicitado el resumen de noticias del Club Capablanca Salamanca.\n\n' +
        'Abre este enlace y pulsa «Confirmar suscripción»: ' + url + '\n\n' +
        'El enlace caduca en 48 horas. Si no lo solicitaste, ignora el correo.', null, from);
    } catch (_) { /* A later signup can retry, within the same limits. */ }
  });
}

function applyToken_(config, action, value) {
  return locked_(() => {
    const state = openState_(config, action === 'confirmar');
    const id = value.split('.')[0];
    if (!state.secret || !equalToken_(value, token_(state.secret, action, id))) return false;
    const rows = sheetRows_(state.subs, SUB_HEADERS.length);
    const index = rows.findIndex(row => row[1] === id);
    if (index < 0) return action === 'baja'; // A previously used signed unsubscribe remains harmless.
    const row = rows[index];
    const range = state.subs.getRange(index + 2, 1, 1, SUB_HEADERS.length);
    if (action === 'baja') {
      if (row[2] !== 'activa') return false;
      range.clearContent();
      return true;
    }
    if (row[2] === 'activa') return true; // Repeated POST must not move the cursor.
    if (row[2] !== 'pendiente' || Date.now() - row[3] >= NEWS.pendingDays * NEWS.day) return false;
    // Record everything already visible at activation, even if the daily trigger has not seen it.
    const ledger = appendUnseen_(state.items, fetchFeed_());
    SpreadsheetApp.flush();
    range.setValues([[row[0], row[1], 'activa', '', ledger.length]]);
    return true;
  });
}

function enviarResumenDiario_() {
  const start = Date.now();
  const config = config_();
  const snapshot = locked_(() => {
    const state = openState_(config, true);
    const recipients = [];
    sheetRows_(state.subs, SUB_HEADERS.length).forEach((row, i) => {
      if (row[2] === 'pendiente' && start - row[3] >= NEWS.pendingDays * NEWS.day) {
        state.subs.getRange(i + 2, 1, 1, SUB_HEADERS.length).clearContent();
      } else if (row[2] === 'activa') {
        recipients.push({ n: i + 2, id: row[1], cursor: row[4] });
      }
    });
    const ledger = appendUnseen_(state.items, fetchFeed_());
    return { ledger, recipients: recipients.sort((a, b) => a.cursor - b.cursor), state };
  });
  for (const recipient of snapshot.recipients) {
    if (Date.now() - start >= NEWS.digestRuntimeMs) break;
    if (recipient.cursor >= snapshot.ledger.length) continue;
    const canContinue = locked_(() => deliverDigest_(config, snapshot, recipient));
    if (!canContinue) break;
  }
}

function deliverDigest_(config, snapshot, recipient) {
  const range = snapshot.state.subs.getRange(recipient.n, 1, 1, SUB_HEADERS.length);
  const [email, id, status, , cursor] = range.getValues()[0];
  if (id !== recipient.id || status !== 'activa') return true;
  if (!Number.isSafeInteger(cursor) || cursor < 0 || !ROW_ID.test(id) || normalizeEmail_(email) !== email || !email) {
    throw new Error('Una suscripción activa tiene datos inválidos.');
  }
  const batch = snapshot.ledger.slice(cursor, cursor + NEWS.itemsPerDigest);
  if (!batch.length) return true;
  const url = actionUrl_(config.url, 'baja', token_(snapshot.state.secret, 'baja', id));
  const body = digest_(batch.slice().reverse(), url);
  const from = alias_();
  if (!reserveAttempt_(config.props, 'd', Date.now())) return false;
  try {
    send_(email, 'Novedades · Club Capablanca Salamanca', body.text, body.html, from);
  } catch (_) {
    throw new Error('Gmail rechazó o no confirmó un envío. Se conserva el cursor para reintentar.');
  }
  range.setValues([[email, id, status, '', cursor + batch.length]]);
  return true;
}

function send_(email, subject, text, html, from) {
  if (!from || from.toLowerCase() !== NEWS.alias) throw new Error('No se enviará sin el alias obligatorio.');
  const options = { from, name: 'Club Capablanca Salamanca' };
  if (html) options.htmlBody = html;
  GmailApp.sendEmail(email, subject, text, options);
}

function actionUrl_(url, action, token) {
  return url + '?action=' + encodeURIComponent(action) + '&token=' + encodeURIComponent(token);
}

function escape_(value) {
  return String(value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
}

function digest_(articles, unsubscribe) {
  return {
    text: 'Novedades del Club Capablanca Salamanca\n\n' + articles.map(item =>
      `${item.title}\n${item.description}\n${item.url}`).join('\n\n') +
      '\n\nPara dejar de recibir estos correos, abre el enlace y confirma la baja: ' + unsubscribe,
    html: '<h1>Novedades del Club Capablanca Salamanca</h1><ul>' + articles.map(item =>
      `<li><a href="${escape_(item.url)}">${escape_(item.title)}</a><p>${escape_(item.description)}</p></li>`).join('') +
      `</ul><p><a href="${escape_(unsubscribe)}">Dejar de recibir estos correos</a> (requiere confirmar la baja).</p>`
  };
}

function page_(content) {
  const styles = `
    :root{color-scheme:light;--azul:#16305e;--dorado:#b08d3e;--marfil:#f5efe3;--tinta:#2c2a26}
    *{box-sizing:border-box}
    body{margin:0;padding:clamp(1rem,5vw,4rem) 1rem;background:var(--marfil);color:var(--tinta);font:1rem/1.6 system-ui,sans-serif}
    main{max-width:38rem;margin-inline:auto;overflow:hidden;border:1px solid #d9cdb7;border-radius:1rem;background:#fffdf8;box-shadow:0 .75rem 2rem #16305e12}
    header{padding:clamp(1.25rem,5vw,2.25rem);border-bottom:.25rem solid var(--dorado);background:var(--azul);color:var(--marfil)}
    h1{max-width:24ch;margin:0;font:700 clamp(1.5rem,5vw,2.25rem)/1.2 Georgia,serif;text-wrap:balance}
    .contenido{padding:clamp(1.25rem,5vw,2.25rem)}
    .contenido > :first-child{margin-top:0}
    .contenido > :last-child{margin-bottom:0}
    form{display:grid;gap:.65rem;margin:1.25rem 0 0}
    label{color:var(--azul);font-weight:650}
    input[type=email]{width:100%;min-height:3rem;padding:.65rem .85rem;border:1px solid #8e8576;border-radius:.45rem;background:#fff;color:var(--tinta);font:inherit}
    button{min-height:3rem;justify-self:start;margin-top:.25rem;padding:.65rem 1.15rem;border:1px solid var(--azul);border-radius:.45rem;background:var(--azul);color:var(--marfil);font:inherit;font-weight:700;cursor:pointer}
    button:hover{background:#23477d}
    :focus-visible{outline:2px solid var(--azul);outline-offset:3px}
    form + p{margin-top:1.25rem;padding-top:1rem;border-top:1px solid #ded5c5;font-size:.875rem;overflow-wrap:anywhere}
    @media(max-width:30rem){button{width:100%}}
  `;
  return HtmlService.createHtmlOutput('<!doctype html><html lang="es"><head><meta charset="utf-8">' +
    '<meta name="referrer" content="no-referrer"><title>Noticias · Club Capablanca Salamanca</title>' +
    '<style>' + styles + '</style></head><body><main>' +
    '<header><h1>Noticias del Club Capablanca Salamanca</h1></header>' +
    '<div class="contenido">' + content + '</div></main></body></html>')
    .setTitle('Noticias · Club Capablanca Salamanca').addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function message_(text) {
  return page_(`<p>${escape_(text)}</p>`);
}

function formStart_(url, action) {
  return `<form method="post" action="${escape_(url)}" target="_top">` +
    `<input type="hidden" name="action" value="${escape_(action)}">`;
}

function signupForm_(url) {
  return '<p>Recibe un resumen cuando publiquemos noticias. Antes de recibirlo, tendrás que confirmar tu dirección por correo.</p>' +
    formStart_(url, 'alta') + '<label for="email">Correo electrónico</label>' +
    '<input id="email" name="email" type="email" maxlength="254" autocomplete="email" required>' +
    '<button type="submit">Solicitar suscripción</button></form>' +
    '<p>Guardamos tu correo para gestionar el resumen. Puedes darte de baja desde cualquier resumen. ' +
    'Para cuestiones sobre tus datos, escribe a contacto@webcharra.es.</p>';
}

function tokenForm_(url, action, token) {
  const label = action === 'confirmar' ? 'Confirmar suscripción' : 'Confirmar baja';
  return '<p>Para completar la operación, pulsa el botón.</p>' + formStart_(url, action) +
    `<input type="hidden" name="token" value="${escape_(token)}"><button type="submit">${label}</button></form>`;
}
