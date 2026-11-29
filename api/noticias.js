// Titulares del día electoral desde los RSS públicos de los principales medios.
// Solo se devuelve titular, enlace, medio y hora; el lector abre la noticia en la web del medio.
//
// Equilibrio editorial (interno, no se muestra en la app):
//   g:'i' = línea progresista / centro-izquierda, g:'d' = conservadora / centro-derecha, g:'c' = centro, público o agencia.
//   - Cinco medios por bloque; si alguno no responde, entra un medio de reserva del mismo bloque.
//   - Como mucho CAP titulares por medio.
//   - Izquierda y derecha aportan el mismo número de titulares.
//   - Arriba va lo último de cada medio (uno por medio) y después el resto por hora.
const FEEDS = [
  { s: 'El País', g: 'i', u: ['https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/section/espana/portada'] },
  { s: 'elDiario.es', g: 'i', u: ['https://www.eldiario.es/rss/politica/', 'https://www.eldiario.es/rss/'] },
  { s: 'infoLibre', g: 'i', u: ['https://www.infolibre.es/rss/politica', 'https://www.infolibre.es/rss'] },
  { s: 'Público', g: 'i', u: ['https://www.publico.es/rss/politica', 'https://www.publico.es/rss/', 'https://www.publico.es/rss/espana'] },
  { s: 'Cadena SER', g: 'i', u: ['https://cadenaser.com/arc/outboundfeeds/rss/?outputType=xml', 'https://cadenaser.com/arc/outboundfeeds/rss/category/nacional/?outputType=xml', 'https://cadenaser.com/rss/'] },
  { s: 'El Periódico', g: 'i', r: 1, u: ['https://www.elperiodico.com/es/rss/politica/rss.xml', 'https://www.elperiodico.com/es/rss/rss_portada.xml'] },
  { s: 'El HuffPost', g: 'i', r: 1, u: ['https://www.huffingtonpost.es/feeds/index.xml', 'https://www.huffingtonpost.es/feeds/verticals/spain/index.xml'] },
  { s: 'laSexta', g: 'i', r: 1, u: ['https://www.lasexta.com/rss/351410.xml'] },

  { s: 'El Mundo', g: 'd', u: ['https://e00-elmundo.uecdn.es/elmundo/rss/espana.xml', 'https://e00-elmundo.uecdn.es/elmundo/rss/portada.xml'] },
  { s: 'ABC', g: 'd', u: ['https://www.abc.es/rss/2.0/espana/', 'https://www.abc.es/rss/feeds/abc_EspanaEspana.xml'] },
  { s: 'El Confidencial', g: 'd', u: ['https://rss.elconfidencial.com/espana/'] },
  { s: 'El Español', g: 'd', u: ['https://www.elespanol.com/rss/espana/'] },
  { s: 'La Razón', g: 'd', u: ['https://www.larazon.es/rss/espana.xml', 'https://www.larazon.es/arc/outboundfeeds/rss/?outputType=xml', 'https://www.larazon.es/rss/portada.xml'] },
  { s: 'COPE', g: 'd', r: 1, u: ['https://www.cope.es/api/es/news/rss.xml', 'https://www.cope.es/rss/actualidad'] },
  { s: 'The Objective', g: 'd', r: 1, u: ['https://theobjective.com/espana/feed/', 'https://theobjective.com/feed/'] },

  { s: 'RTVE', g: 'c', u: ['https://api2.rtve.es/rss/temas_noticias.xml', 'https://api2.rtve.es/rss/temas_espana.xml'] },
  { s: 'EFE', g: 'c', u: ['https://efe.com/espana/feed/', 'https://efe.com/feed/'] },
  { s: 'Europa Press', g: 'c', u: ['https://www.europapress.es/rss/rss.aspx?ch=00066', 'https://www.europapress.es/rss/rss.aspx'] },
  { s: '20minutos', g: 'c', u: ['https://www.20minutos.es/rss/nacional/'] },
  { s: 'La Vanguardia', g: 'c', u: ['https://www.lavanguardia.com/rss/politica.xml'] },
  { s: 'Newtral', g: 'c', r: 1, u: ['https://www.newtral.es/feed/'] },
];
const SIDE = 5;      // medios por bloque
const CAP = 6;       // titulares por medio
const MAX = 90;

const KW = /elecci|electoral|29n|29-n|\burnas?\b|\bvot[aoó]|votaci|votant|escrutinio|participaci|candidat|investidura|sondeo|encuesta|jornada de reflexi|\bescaños?\b|mayor[ií]a absoluta|recuento|\bpactos?\b|hemiciclo/i;

const ENT = { aacute: 'á', eacute: 'é', iacute: 'í', oacute: 'ó', uacute: 'ú', Aacute: 'Á', Eacute: 'É', Iacute: 'Í', Oacute: 'Ó', Uacute: 'Ú', ntilde: 'ñ', Ntilde: 'Ñ', uuml: 'ü', Uuml: 'Ü', iexcl: '¡', iquest: '¿', laquo: '«', raquo: '»', ldquo: '“', rdquo: '”', lsquo: '‘', rsquo: '’', hellip: '…', mdash: '—', ndash: '–', euro: '€', ccedil: 'ç', middot: '·' };
function decode(s) {
  return s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/<[^>]+>/g, ' ')
    .replace(/&#(\d+);/g, (m, n) => String.fromCharCode(+n)).replace(/&#x([0-9a-f]+);/gi, (m, n) => String.fromCharCode(parseInt(n, 16)))
    .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&([a-z]+);/gi, (m, n) => ENT[n] || m).replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ').trim();
}
function tag(block, name) {
  const m = block.match(new RegExp('<' + name + '(?:\\s[^>]*)?>([\\s\\S]*?)</' + name + '>', 'i'));
  return m ? decode(m[1]) : '';
}
function parse(xml, src) {
  const items = []; const re = /<(item|entry)[\s>][\s\S]*?<\/\1>/gi; let m;
  while ((m = re.exec(xml)) && items.length < 60) {
    const b = m[0];
    let link = tag(b, 'link');
    if (!/^https?:\/\//.test(link)) { const l = b.match(/<link[^>]*href="([^"]+)"/i); link = l ? l[1] : ''; }
    if (!/^https?:\/\//.test(link)) { const g = tag(b, 'guid'); if (/^https?:\/\//.test(g)) link = g; }
    const title = tag(b, 'title');
    const d = Date.parse(tag(b, 'pubDate') || tag(b, 'updated') || tag(b, 'published') || tag(b, 'dc:date'));
    if (title && /^https?:\/\//.test(link)) items.push({ s: src, t: title.slice(0, 220), u: link, d: isNaN(d) ? null : d });
  }
  return items;
}
async function getUrl(src, url, acc) {
  const c = new AbortController(); const to = setTimeout(() => c.abort(), 6000);
  try {
    const r = await fetch(url, { signal: c.signal, redirect: 'follow', headers: { 'user-agent': 'Mozilla/5.0 (compatible; Pactometro29N/1.0; lector RSS; +https://pactometro-29n.vercel.app)', accept: acc || 'application/rss+xml, application/atom+xml, application/xml, text/xml;q=0.9, */*;q=0.8', 'accept-language': 'es-ES,es;q=0.9' } });
    if (r.status === 406 && !acc) { clearTimeout(to); return getUrl(src, url, '*/*'); }
    if (!r.ok) return { url, st: r.status, items: [] };
    const buf = Buffer.from(await r.arrayBuffer());
    let enc = ((r.headers.get('content-type') || '').match(/charset=([\w-]+)/i) || [])[1];
    if (!enc) { const h = buf.subarray(0, 300).toString('latin1').match(/encoding=["']([\w-]+)/i); enc = h && h[1]; }
    let xml; try { xml = new TextDecoder((enc || 'utf-8').toLowerCase()).decode(buf); } catch (e) { xml = buf.toString('utf8'); }
    return { url, st: r.status, items: parse(xml, src) };
  } catch (e) { return { url, st: e && e.name === 'AbortError' ? 'timeout' : 'error', items: [] }; } finally { clearTimeout(to); }
}
// Prueba todas las direcciones del medio a la vez y se queda con la primera (en orden) que traiga titulares.
async function getFeed(f) {
  const tries = await Promise.all(f.u.map(u => getUrl(f.s, u)));
  tries.forEach(t => { t.rel = t.items.filter(i => KW.test(i.t)).length; });
  const okT = tries.filter(t => t.items.length).sort((a, b) => b.rel - a.rel)[0];
  return { f, ok: !!okT, items: okT ? okT.items : [], tries };
}

function balance(out, now) {
  const since = now - 36 * 3600e3, fut = now + 3600e3;
  const rel = o => o.items.filter(i => KW.test(i.t) && (!i.d || (i.d > since && i.d < fut)));
  // 1) Medios activos: cinco por bloque, con reservas si falta alguno.
  const active = [];
  for (const g of ['i', 'd', 'c']) {
    const main = out.filter(o => o.f.g === g && !o.f.r);
    const res = out.filter(o => o.f.g === g && o.f.r);
    const live = main.filter(o => rel(o).length);
    for (const o of res) { if (live.length >= SIDE) break; if (rel(o).length) live.push(o); }
    active.push(...main, ...res.filter(o => live.includes(o)));
  }
  // 2) Titulares relevantes, sin repetidos, como mucho CAP por medio.
  const seen = new Set(); const per = new Map();
  const all = active.flatMap(o => rel(o).map(i => Object.assign({ g: o.f.g }, i))).sort((a, b) => (b.d || 0) - (a.d || 0));
  for (const i of all) {
    const k = i.t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ').slice(0, 70);
    if (seen.has(k)) continue; seen.add(k);
    const a = per.get(i.s) || []; if (a.length < CAP) { a.push(i); per.set(i.s, a); }
  }
  // 3) Mismo número de titulares de izquierda y de derecha: se recorta el bloque que más tenga,
  //    quitando siempre el titular más antiguo del medio que más aporte.
  const side = g => [...per.values()].filter(a => a.length && a[0].g === g);
  const cnt = g => side(g).reduce((n, a) => n + a.length, 0);
  const target = Math.max(Math.min(cnt('i'), cnt('d')), 6);
  for (const g of ['i', 'd']) {
    while (cnt(g) > target) {
      const a = side(g).sort((x, y) => y.length - x.length || (x[x.length - 1].d || 0) - (y[y.length - 1].d || 0))[0];
      a.pop();
    }
  }
  // 4) Orden: lo último de cada medio arriba, luego el resto por hora.
  const lists = [...per.values()].filter(a => a.length);
  const byTime = (a, b) => (b.d || 0) - (a.d || 0);
  const top = lists.map(a => a[0]).sort(byTime);
  const rest = lists.flatMap(a => a.slice(1)).sort(byTime);
  const items = top.concat(rest).slice(0, MAX).map(({ s, t, u, d }) => ({ s, t, u, d }));
  const shown = {}; items.forEach(i => { shown[i.s] = (shown[i.s] || 0) + 1; });
  return { active, items, top: top.length, shown };
}

async function handler(req, res) {
  const out = await Promise.all(FEEDS.map(getFeed));
  const now = Date.now();
  const { active, items, top, shown } = balance(out, now);
  const debug = /[?&]debug=1/.test(req.url || '');
  const fuentes = active.map(o => {
    const f = { s: o.f.s, ok: o.ok, n: shown[o.f.s] || 0 };
    if (debug) Object.assign(f, { g: o.f.g, r: !!o.f.r, raw: o.items.length, tries: o.tries.map(t => ({ url: t.url, st: t.st, n: t.items.length, rel: t.rel })) });
    return f;
  });
  const body = { at: now, top, fuentes, items };
  if (debug) body.reservas = out.filter(o => o.f.r && !active.includes(o)).map(o => ({ s: o.f.s, ok: o.ok, raw: o.items.length, tries: o.tries.map(t => ({ url: t.url, st: t.st, n: t.items.length })) }));
  res.setHeader('Cache-Control', debug ? 'no-store' : 's-maxage=120, stale-while-revalidate=600');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.statusCode = 200;
  res.end(JSON.stringify(body));
}
module.exports = handler;
module.exports.parse = parse;
module.exports.balance = balance;
module.exports.FEEDS = FEEDS;
