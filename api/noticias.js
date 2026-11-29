// Titulares del día electoral desde los RSS públicos de los principales medios.
// Solo se devuelve titular, enlace, medio y hora; el lector abre la noticia en la web del medio.
const FEEDS = [
  ['El País', 'https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/section/espana/portada'],
  ['El Mundo', 'https://e00-elmundo.uecdn.es/elmundo/rss/espana.xml'],
  ['ABC', 'https://www.abc.es/rss/2.0/espana/'],
  ['elDiario.es', 'https://www.eldiario.es/rss/politica/'],
  ['La Vanguardia', 'https://www.lavanguardia.com/rss/politica.xml'],
  ['El Confidencial', 'https://rss.elconfidencial.com/espana/'],
  ['20minutos', 'https://www.20minutos.es/rss/nacional/'],
  ['Europa Press', 'https://www.europapress.es/rss/rss.aspx?ch=00066'],
  ['El Español', 'https://www.elespanol.com/rss/espana/'],
  ['Público', 'https://www.publico.es/rss/politica'],
  ['La Razón', 'https://www.larazon.es/rss/espana.xml'],
  ['RTVE', 'https://api2.rtve.es/rss/temas_espana.xml'],
  ['infoLibre', 'https://www.infolibre.es/rss/politica'],
  ['El Periódico', 'https://www.elperiodico.com/es/rss/politica/rss.xml'],
];
const KW = /elecci|29n|29-n|urnas?\b|votaci|votant|\bvoto|colegios? electoral|escrutinio|participaci|mesa electoral|jornada electoral|candidat|investidura|feij[oó]o|s[aá]nchez|abascal|colau|irene montero|\bpp\b|psoe|\bvox\b|frente amplio|podemos|sondeo|encuesta|interior|congreso|senado|jornada de reflexi/i;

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
  while ((m = re.exec(xml)) && items.length < 40) {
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
async function getFeed(src, url) {
  const c = new AbortController(); const to = setTimeout(() => c.abort(), 6000);
  try {
    const r = await fetch(url, { signal: c.signal, redirect: 'follow', headers: { 'user-agent': 'Mozilla/5.0 (compatible; pactometro-29n/1.0; lector RSS)', accept: 'application/rss+xml, application/atom+xml, application/xml, text/xml, */*' } });
    if (!r.ok) return { src, ok: false, items: [] };
    const buf = Buffer.from(await r.arrayBuffer());
    let enc = ((r.headers.get('content-type') || '').match(/charset=([\w-]+)/i) || [])[1];
    if (!enc) { const h = buf.subarray(0, 300).toString('latin1').match(/encoding=["']([\w-]+)/i); enc = h && h[1]; }
    let xml; try { xml = new TextDecoder((enc || 'utf-8').toLowerCase()).decode(buf); } catch (e) { xml = buf.toString('utf8'); }
    return { src, ok: true, items: parse(xml, src) };
  } catch (e) { return { src, ok: false, items: [] }; } finally { clearTimeout(to); }
}
async function handler(req, res) {
  const out = await Promise.all(FEEDS.map(([s, u]) => getFeed(s, u)));
  const since = Date.now() - 36 * 3600e3; const seen = new Set();
  let items = out.flatMap(o => o.items).filter(i => KW.test(i.t) && (!i.d || (i.d > since && i.d < Date.now() + 3600e3)))
    .filter(i => { const k = i.t.toLowerCase().replace(/[^a-z0-9áéíóúñü ]/g, '').slice(0, 70); if (seen.has(k)) return false; seen.add(k); return true; });
  items.sort((a, b) => (b.d || 0) - (a.d || 0)); items = items.slice(0, 90);
  res.setHeader('Cache-Control', 's-maxage=120, stale-while-revalidate=600');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.statusCode = 200;
  res.end(JSON.stringify({ at: Date.now(), fuentes: out.map(o => ({ s: o.src, ok: o.ok, n: o.items.length })), items }));
}
module.exports = handler;
module.exports.parse = parse;
