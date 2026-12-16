// =============================================================================
//  Ide Gila — AI concept images for the simulator on /produk-custom/
// -----------------------------------------------------------------------------
//  A Cloudflare Worker on the owner's account, running the open-source model
//  FLUX.1 [schnell] (Apache 2.0) on Workers AI's free daily allowance.
//
//  The visitor never sends text: only ids from the lists below. The prompt is
//  built here from those ids, so nothing typed (school name, logo) reaches the
//  model, and nobody can use this endpoint as a general image generator.
//  Every combination of ids and variation is generated once and then served
//  from cache, so repeat requests show the same image and cost nothing.
// =============================================================================

// Products the factory makes, described for the model.
export const PRODUK = {
  rapor: 'a hardcover school report book folder (Indonesian "rapor"), A4 size, closed, front cover facing the camera',
  ijazah: 'a hardcover diploma certificate folder for a school, A4 size, closed, front cover facing the camera',
  sertifikat: 'a hardcover certificate and seminar document folder for an office event, A4 size, closed, front cover facing the camera',
  'clear-holder': 'a translucent polypropylene plastic display book (clear holder) with clear sleeves visible inside, A4 size',
};

export const MODEL = {
  jahit: 'with neat visible stitched edges around the cover',
  press: 'with a smooth heat-pressed cover and no stitching',
};

// Cover colours the simulator offers (map covers and PP colours).
export const WARNA = {
  oranye: 'orange', hijau: 'green', ungu: 'purple', biru: 'blue', hitam: 'black', 'hijau-tua': 'dark forest green',
  navy: 'navy blue', maroon: 'maroon red', abu: 'grey', kuning: 'yellow', merah: 'red', pink: 'pink',
  'biru-tosca': 'turquoise', bening: 'clear transparent', 'putih-susu': 'milky white',
};

export const POLY = { emas: 'gold foil', silver: 'silver foil', 'biru-tua': 'dark blue foil' };

// Decoration themes. Neutral motifs only: no flags, emblems or insignia.
// Written to steer the model away from its default (Victorian filigree): each
// names the motif's shape, where it sits, and what to avoid.
export const TEMA = {
  minimalis: 'a minimalist modern layout: one thin straight rule line and small corner brackets, lots of empty space, no ornaments',
  batik: 'an authentic Indonesian batik parang motif: rows of diagonal interlocking S-shaped wave bands, as a wide band along the bottom edge of the cover, not floral, not European filigree',
  ceria: 'playful flat shapes for primary school children along the edges: small stars, clouds, pencils and rulers, cheerful and simple',
  klasik: 'an elegant classic double-line rectangular frame with small ornamental corner pieces',
  alam: 'fine line-art leaves and branches growing from one bottom corner',
  geometris: 'an interlocking Islamic geometric star pattern as a band across the top and bottom of the cover',
  sains: 'subtle science and technology line motifs in one corner: circuit board traces, an atom and a gear',
  nusantara: 'Indonesian kawung motif (four-petal circles in a grid) as a narrow border around the cover',
};

// Bumped whenever a prompt changes, so cached images of the old prompt are not reused.
export const PROMPT_VERSI = 3;

export const MAX_VARIASI = 3;

// The prompt for a request, or null when any id is unknown.
export function buildPrompt(q) {
  const produk = PRODUK[q.produk];
  const warna = WARNA[q.warna];
  const poly = POLY[q.poly];
  const tema = TEMA[q.tema];
  const model = q.produk === 'clear-holder' ? '' : MODEL[q.model];
  if (!produk || !warna || !poly || !tema || model === undefined) return null;
  return [
    `Professional product photo of ${produk}${model ? ', ' + model : ''}.`,
    `The cover is ${warna}, decorated with ${tema}, printed in ${poly}.`,
    'Portrait orientation, standing upright. The whole cover is the solid coloured material; leave only a small plain space in the upper centre where a school logo would go. No white panels, no lettering, no words, no logos.',
    'Soft studio lighting, light neutral background, sharp focus, photorealistic.',
  ].join(' ');
}

// Request ids from a URL, or null when something is missing or out of range.
export function readQuery(url) {
  const p = url.searchParams;
  const q = { produk: p.get('produk'), model: p.get('model') || '', warna: p.get('warna'), poly: p.get('poly'), tema: p.get('tema') };
  const variasi = Number(p.get('v') || '1');
  if (!Number.isInteger(variasi) || variasi < 1 || variasi > MAX_VARIASI) return null;
  const prompt = buildPrompt(q);
  if (!prompt) return null;
  // One cache entry per combination and variation (Workers AI's FLUX takes no seed).
  const key = ['p' + PROMPT_VERSI, q.produk, q.model, q.warna, q.poly, q.tema, variasi].join('|');
  let seed = 0;
  for (const ch of key) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
  return { ...q, variasi, prompt, seed, key };
}

const ALLOWED_ORIGINS = ['https://agatha-felix.com', 'https://www.agatha-felix.com', 'http://localhost:4173'];

// Search Console listed https://ide.agatha-felix.com/ as a 404 (4 Dec 2026).
// This host is an API, not a page: every answer says noindex, and robots.txt
// keeps crawlers off it.
const NOINDEX = { 'X-Robots-Tag': 'noindex, nofollow' };
export const ROBOTS = 'User-agent: *\nDisallow: /\n';

function cors(origin) {
  const allow = ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0];
  return { 'Access-Control-Allow-Origin': allow, 'Access-Control-Allow-Methods': 'GET, OPTIONS', Vary: 'Origin', ...NOINDEX };
}

function teks(status, message, origin) {
  return new Response(message, { status, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store', ...cors(origin) } });
}

export default {
  async fetch(request, env, ctx) {
    const origin = request.headers.get('Origin') || '';
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors(origin) });
    if (request.method !== 'GET') return teks(405, 'Metode tidak didukung', origin);
    const url = new URL(request.url);
    if (url.pathname === '/robots.txt') {
      return new Response(ROBOTS, { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=86400', ...NOINDEX } });
    }
    if (url.pathname !== '/ide') return teks(404, 'Tidak ditemukan', origin);
    // Only our own pages may embed the images.
    if (origin && !ALLOWED_ORIGINS.includes(origin)) return teks(403, 'Tidak diizinkan', origin);

    const q = readQuery(url);
    if (!q) return teks(400, 'Pilihan tidak dikenali', origin);

    // Cached? Same combination, same image, no model run.
    const cache = caches.default;
    const cacheKey = new Request('https://ide-gila.cache/' + encodeURIComponent(q.key));
    const hit = await cache.match(cacheKey);
    if (hit) return new Response(hit.body, { headers: { ...Object.fromEntries(hit.headers), ...cors(origin) } });

    // Per-visitor limit (Workers rate limiting binding, when configured).
    if (env.LIMIT) {
      const ip = request.headers.get('CF-Connecting-IP') || 'anon';
      const { success } = await env.LIMIT.limit({ key: ip });
      if (!success) return teks(429, 'Terlalu banyak permintaan. Coba lagi sebentar lagi.', origin);
    }

    let out;
    try {
      out = await env.AI.run('@cf/black-forest-labs/flux-1-schnell', { prompt: q.prompt, steps: 4 });
    } catch (err) {
      // The free daily allowance is used up, or the model is busy. Logged for `wrangler tail`.
      console.log('ide-gila AI error', err && (err.message || String(err)));
      return teks(503, 'Generator ide sedang penuh. Coba lagi nanti, atau langsung chat kami.', origin);
    }
    if (!out || !out.image) return teks(502, 'Gambar tidak berhasil dibuat', origin);

    const bytes = Uint8Array.from(atob(out.image), (c) => c.charCodeAt(0));
    const headers = { 'Content-Type': 'image/jpeg', 'Cache-Control': 'public, max-age=2592000, immutable' };
    ctx.waitUntil(cache.put(cacheKey, new Response(bytes, { headers })));
    return new Response(bytes, { headers: { ...headers, ...cors(origin) } });
  },
};
