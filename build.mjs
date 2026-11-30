// ============================================================================
// Agatha Felix — static site builder
// ----------------------------------------------------------------------------
// Reads the "Website v2" UI kit from project/ and emits a
// fully self-contained, deployable `dist/` folder:
//   - JSX is transpiled to plain JS at BUILD time (no Babel in the browser)
//   - React/ReactDOM are vendored as PRODUCTION builds (no CDN dev build)
//   - all ../../ asset paths are rewritten to root-relative (/assets/...)
//   - clean URLs via folders (/produk-standar/, /produk-custom/)
//   - SEO: per-page <meta>, Open Graph, Twitter cards, robots.txt, sitemap.xml
//   - GitHub Pages: .nojekyll (keep _ds_bundle.js) + CNAME (custom domain)
// ============================================================================

import esbuild from 'esbuild';
import { promises as fs } from 'fs';
import { execFileSync } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildComponents, optimizePhotos, prerender, responsiveVariants } from './build-tools.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = __dirname;                              // repo root
const SRC = path.resolve(ROOT, 'project');           // design system source
const KIT = path.join(SRC, 'ui_kits/website_v2');    // the website kit
const DIST = path.join(ROOT, 'dist');

// ---------------------------------------------------------------------------
//  EDIT ME — site-wide config
// ---------------------------------------------------------------------------
const SITE = {
  domain: 'https://agatha-felix.com',  // canonical origin, NO trailing slash
  cname: 'agatha-felix.com',           // GitHub Pages custom domain (CNAME file)
  brand: 'Agatha Felix',
  legalName: 'Agatha Felix Stationery',
  locale: 'id_ID',
  themeColor: '#E8542D',               // af-orange
  ogImage: '/assets/hero-products.png',// social share preview (≈1200×630 ideal)
  logo: '/assets/logo-agatha-felix.png',
  whatsapp: '6282219472613',           // also the single source in Shell.jsx
  // Local SEO (Google Business Profile + LocalBusiness schema)
  city: 'Kota Bekasi',
  region: 'Jawa Barat',
  country: 'ID',
  // Same street line as the /raporsekolah/ page and its schema, so search engines see one address.
  street: 'Jl. Mahoni Raya No.75, RT.001/RW.008, Bekasi Jaya, Kec. Bekasi Timur',
  postalCode: '17112',
  mapsUrl: 'https://maps.app.goo.gl/GA1jHXYczEmmMN136',
  sameAs: ['https://www.instagram.com/agathafelix_indonesia/'],
  openingHours: { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '08:00', closes: '17:00' },
  minify: true,
  // Google Ads conversion tracking, injected into every generated page.
  googleAdsId: 'AW-18374325686',
  waConversionLabel: 'AW-18374325686/elV-CN2Bhe4cELbrx7lE',
  // Existing GA4 web stream in Agatha Felix DB (property 464888556).
  googleAnalyticsId: 'G-F2P4YVFY6P',
  // Microsoft Clarity project ID (heatmaps, scroll depth, recordings). Empty
  // means Clarity stays off. The project must keep its Cookies setting OFF.
  clarityId: 'ytbsysdvb4',
  // OpenAI Ads pixel (ads in ChatGPT). Empty means it stays off.
  openaiPixelId: 'VaTmStM36AKmtEDsVX11jV',
};

// ---------------------------------------------------------------------------
//  Hand-written pages that are NOT generated from the JSX kit
// ---------------------------------------------------------------------------
// Everything under project/static/ is copied into dist/ verbatim. Ad landing
// pages live there: plain HTML on purpose (no React, no shared shell) so they
// load fast and can be iterated on independently of the main site.
//
// They MUST live in the source tree: cleanDist() wipes dist/ on every build, so
// a page that exists only in dist/ is destroyed by the next deploy.
const STATIC_PAGES = [
  { canonical: '/raporsekolah/', inSitemap: true },
  { canonical: '/kebijakan-privasi/', inSitemap: true },
  // Internal HPP calculator: noindex, untracked, never linked from the site.
  { canonical: '/admin/', inSitemap: false },
];
// Kit modules used only by hand-written pages (not prerendered).
const STATIC_MODULES = ['AdminHpp'];

// ---------------------------------------------------------------------------
//  Per-page definitions (mirrors the original *.html glue scripts)
// ---------------------------------------------------------------------------
const PAGES = [
  {
    out: 'index.html',
    canonical: '/',
    // Each page owns one search intent: the factory and catalogue here, rapor and
    // ijazah on /raporsekolah/, logo maps for offices on /produk-custom/.
    // Descriptions stay at 155 characters or fewer so Google shows them whole.
    title: 'Pabrik Map Plastik di Bekasi — Grosir & Custom | Agatha Felix',
    description:
      'Pabrik map plastik di Bekasi Timur: clear holder, map kancing, business file grosir, ' +
      'plus map custom logo & sampul raport sekolah. Bukan reseller.',
    sections: ['Shell', 'HeroMap', 'Portfolio', 'BerandaSections'],
    glue: `
      function BerandaPage() {
        return (
          <div data-screen-label="Beranda">
            <window.HeaderV2 active="/" />
            <main>
              <window.HeroV2 />
              <window.MarqueeV2 />
              <window.ProdukTeaserV2 />
              <window.SekolahV2 />
              <window.FactoryBand />
              <window.CaraPesanV2 />
              <window.TestimoniV2 />
              <window.FAQV2 />
              <window.CTAV2 />
            </main>
            <window.FooterV2 />
            <window.FloatingWAV2 />
          </div>
        );
      }
      ReactDOM.hydrateRoot(document.getElementById('root'), <BerandaPage/>);
    `,
  },
  {
    out: 'produk-standar/index.html',
    canonical: '/produk-standar/',
    // 1,168 impressions at 0.5% CTR under the old "Katalog Siap Kirim" title
    // (Search Console, 2026-11): price and size now show in the result.
    title: 'Map Plastik Grosir Harga Pabrik — A4 & Folio | Agatha Felix',
    description:
      'Map plastik grosir dari pabrik: clear holder, map kancing, business file, map L, ' +
      'map executive, zipper bag. Beli satuan, lusin, atau grosir, siap kirim.',
    sections: ['Shell', 'Sheet', 'HargaStandar', 'ProdukStandarSections'],
    glue: `ReactDOM.hydrateRoot(document.getElementById('root'), <window.ProdukStandarPage/>);`,
  },
  {
    out: 'produk-custom/index.html',
    canonical: '/produk-custom/',
    title: 'Cetak Map Custom Logo untuk Kantor & Sekolah | Agatha Felix',
    description:
      'Cetak map custom logo untuk kantor, instansi, sekolah & les: map sertifikat, map seminar, ' +
      'clear holder, zipper bag. Mulai 50 pcs, mockup gratis.',
    sections: ['Shell', 'Sheet', 'Simulator', 'Portfolio', 'CustomHarga', 'CustomProduk', 'ProdukCustomSections'],
    glue: `ReactDOM.hydrateRoot(document.getElementById('root'), <window.ProdukCustomPage/>);`,
  },
];

// All section modules referenced by any page (deduped, transpiled once each).
const ALL_SECTIONS = [...new Set(PAGES.flatMap((p) => p.sections))];

// ---------------------------------------------------------------------------
//  Path rewriting: kit-relative -> root-relative + clean URLs
// ---------------------------------------------------------------------------
let rewritePhotos = (code) => code;
function rewriteAssets(code) {
  // ../../assets/x  ->  /assets/x   (kit lived two levels deep in the DS)
  return rewritePhotos(code.split('../../').join('/'));
}
function rewriteLinks(code) {
  // internal page links -> clean URLs (order matters: specific first)
  return code
    .split('produk-standar.html').join('/produk-standar/')
    .split('produk-custom.html').join('/produk-custom/')
    .split('index.html').join('/');
}

// ---------------------------------------------------------------------------
//  Transpile JSX (classic runtime -> global React.createElement)
// ---------------------------------------------------------------------------
async function transpileSource(code) {
  const out = await esbuild.transform(code, {
    loader: 'jsx',
    jsx: 'transform',
    jsxFactory: 'React.createElement',
    jsxFragment: 'React.Fragment',
    target: 'es2018',
    minify: SITE.minify,
    legalComments: 'none',
  });
  // Wrap each file in an IIFE so top-level const/function names stay file-local.
  // (These load as separate classic <script>s sharing one global lexical scope;
  //  cross-file communication happens only through window.*, never top-level names.)
  const body = rewriteLinks(rewriteAssets(out.code));
  return `(function(){\n${body}\n})();\n`;
}

// Shared Google Ads configuration for React and handwritten pages. The click
// handler loads async so it never holds back the first paint, and starts the
// Google tag as soon as it arrives. (Deferred, it ran after the first paint and
// Lighthouse counted it as blocking time.) On the thank-you page the parser only
// reaches it after the synchronous lead-handoff.js whose result it reads.
const GTAG_HEAD = `<script>window.AF_TRACKING=${JSON.stringify({googleAdsId: SITE.googleAdsId, waConversionLabel: SITE.waConversionLabel, googleAnalyticsId: SITE.googleAnalyticsId, clarityId: SITE.clarityId, openaiPixelId: SITE.openaiPixelId})};</script>
<script async src="/js/af-site.js"></script>`;

// ---------------------------------------------------------------------------
//  Critical CSS and fonts
// ---------------------------------------------------------------------------
// /styles.css used to reach the browser as styles.css → five @imported token
// files → the Google Fonts stylesheet: three render-blocking round trips before
// any text could show (lab LCP 5.6 s on /produk-custom/). The tokens are about
// 7 KB, so every page now carries them inline, and the self-hosted fonts are
// preloaded. /styles.css stays for the 404 and admin pages.
const FONT_PRELOADS = ['plus-jakarta-sans-latin.woff2', 'baloo-2-latin.woff2']
  .map((f) => `<link rel="preload" href="/assets/fonts/${f}" as="font" type="font/woff2" crossorigin>`).join('\n');

async function minifyCss(css) {
  const out = await esbuild.transform(css, { loader: 'css', minify: true, legalComments: 'none' });
  // Token files live in /tokens/, so their relative font URLs become absolute.
  return out.code.trim().split('../assets/').join('/assets/');
}
async function siteCss() {
  const main = await fs.readFile(path.join(SRC, 'styles.css'), 'utf8');
  const parts = [];
  for (const [, file] of main.matchAll(/@import url\('([^']+)'\);/g)) {
    parts.push(await fs.readFile(path.join(SRC, file), 'utf8'));
  }
  const css = await minifyCss(parts.join('\n'));
  if (css.includes('@import')) throw new Error('styles.css still imports a stylesheet; inline it too');
  return css;
}
const fontsCss = async () => minifyCss(await fs.readFile(path.join(SRC, 'tokens/fonts.css'), 'utf8'));

// ---------------------------------------------------------------------------
//  HTML document template (with SEO + Open Graph)
// ---------------------------------------------------------------------------
// Read PNG/JPEG pixel dimensions so og:image hints are always truthful.
async function imageSize(absPath) {
  try {
    const b = await fs.readFile(absPath);
    if (b.slice(1, 4).toString() === 'PNG') return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
    if (b[0] === 0xff && b[1] === 0xd8) { // JPEG: scan SOF markers
      let o = 2;
      while (o < b.length) {
        if (b[o] !== 0xff) { o++; continue; }
        const m = b[o + 1];
        if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc)
          return { h: b.readUInt16BE(o + 5), w: b.readUInt16BE(o + 7) };
        o += 2 + b.readUInt16BE(o + 2);
      }
    }
  } catch {}
  return null;
}

// ---------------------------------------------------------------------------
//  Structured data (JSON-LD) for rich results + entity understanding
// ---------------------------------------------------------------------------
// FAQ copy MUST match what's visible in FAQV2 (BerandaSections.jsx) — Google
// requires FAQPage schema to mirror on-page content.
const FAQ_ITEMS = [
  ['Minimal pesan berapa, sih?', 'Minimal 50 pcs untuk produk custom. Makin banyak makin ekonomis: kami sarankan 100 pcs, dengan perkiraan sekitar Rp50.000/pcs. Harga akhir mengikuti model, bahan, dan teknik cetak.'],
  ['Berapa lama jadinya?', '5–14 hari kerja setelah desain kamu setujui, tergantung jumlah dan tingkat kerumitan.'],
  ['Aku nggak bisa desain. Gimana dong?', 'Tenang! Kirim logo dan warna kesukaanmu, tim kami yang buatkan mockup — gratis, revisi sampai cocok.'],
  ['Kirim ke luar pulau bisa?', 'Bisa! Kami kirim ke seluruh Indonesia via ekspedisi. Ongkir dihitung transparan saat penawaran.'],
];

// Same rule for the Custom & Rapor page: must match CUSTOM_FAQ in
// ProdukCustomSections.jsx word for word (test.mjs checks it).
const CUSTOM_FAQ_ITEMS = [
  ['Minimal pesannya berapa?', 'Minimal 50 pcs untuk produk custom. Makin banyak makin ekonomis: kami sarankan 100 pcs, dengan perkiraan sekitar Rp50.000/pcs. Harga akhir mengikuti model, bahan, dan teknik cetak.'],
  ['Berapa lama produksinya?', '5–14 hari kerja setelah desain disetujui dan DP masuk, tergantung jumlah dan tingkat kerumitan.'],
  ['Aku belum punya desain, cuma punya logo. Bisa?', 'Bisa. Kirim logo (JPG, PNG, PDF, atau CDR) dan warna yang kamu mau, tim kami buatkan mockup gratis dan revisi sampai cocok.'],
  ['Teknik cetaknya apa saja?', 'Jahit, press dengan hot print foil emas atau silver, cordura, dan sablon, juga clear holder dan zipper bag berlogo. Contohnya ada di bagian Karya Kami di atas.'],
  ['Ongkos kirimnya bagaimana?', 'Gratis ongkir Jabodetabek untuk pesanan minimal 50 pcs. Luar Jabodetabek kami kirim ke seluruh Indonesia via ekspedisi, ongkirnya dihitung saat penawaran.'],
  ['Seberapa cepat dibalas?', 'Di jam kerja (Senin–Sabtu, 08.00–17.00 WIB) kami balas WhatsApp di bawah 1 jam. Pesan di luar jam itu kami balas di hari kerja berikutnya.'],
];

const faqSchema = (items) => ({
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: items.map(([q, a]) => ({
    '@type': 'Question', name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
});

function organizationSchema() {
  return {
    '@type': ['Organization', 'LocalBusiness'],
    '@id': SITE.domain + '/#organization',
    name: SITE.legalName,
    alternateName: SITE.brand,
    url: SITE.domain + '/',
    logo: SITE.domain + SITE.logo,
    image: SITE.domain + SITE.ogImage,
    description: 'Pabrik map plastik di Bekasi Timur — clear holder, map kancing, business file, map custom logo, hingga sampul rapor dan map ijazah sekolah.',
    telephone: '+' + SITE.whatsapp,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.street,
      postalCode: SITE.postalCode,
      addressLocality: SITE.city, addressRegion: SITE.region, addressCountry: SITE.country,
    },
    hasMap: SITE.mapsUrl,
    areaServed: { '@type': 'Country', name: 'Indonesia' },
    sameAs: SITE.sameAs,
    openingHoursSpecification: [{
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: SITE.openingHours.days,
      opens: SITE.openingHours.opens, closes: SITE.openingHours.closes,
    }],
    contactPoint: {
      '@type': 'ContactPoint', contactType: 'sales',
      telephone: '+' + SITE.whatsapp, availableLanguage: ['id'],
    },
  };
}

// One Product per catalogue card on /produk-standar/, with the card's "Mulai"
// price as the lowest offer. Read from the rendered page's own KATALOG and
// HargaStandar.jsx, so schema and visible prices can never disagree (Google
// requires that). A product without a starting price ("tanya harga") is left
// out: Product markup without an offer is invalid. Never a full price list.
function productListSchema(win) {
  const af = win.AfStandar;
  const harga = win.HARGA_STANDAR && win.HARGA_STANDAR.mulai;
  if (!af || !Array.isArray(af.KATALOG) || !harga) throw new Error('/produk-standar/ no longer exposes its catalogue and starting prices');
  const page = SITE.domain + '/produk-standar/';
  const items = [];
  for (const fam of af.KATALOG) {
    const mulai = af.mulaiDari(fam);
    if (!mulai) continue;
    const priced = fam.variants.filter((v) => harga[v.slug]);
    const images = fam.variants.map((v) => v.card || v.thumb).filter(Boolean).map((src) => SITE.domain + src);
    const offer = {
      '@type': 'AggregateOffer', priceCurrency: 'IDR', lowPrice: mulai.harga,
      offerCount: priced.length, availability: 'https://schema.org/InStock',
      url: page + '#' + fam.slug, seller: { '@id': SITE.domain + '/#organization' },
    };
    // Prices per lusin are for twelve pieces, as the card says.
    if (mulai.satuan === 'lusin') offer.eligibleQuantity = { '@type': 'QuantitativeValue', value: 12, unitText: 'lusin' };
    items.push({
      '@type': 'Product', name: fam.name, description: fam.desc,
      image: images, url: page + '#' + fam.slug,
      brand: { '@type': 'Brand', name: SITE.brand },
      manufacturer: { '@id': SITE.domain + '/#organization' },
      offers: offer,
    });
  }
  if (items.length === 0) throw new Error('No product on /produk-standar/ has a starting price');
  return {
    '@context': 'https://schema.org', '@type': 'ItemList', name: 'Map plastik grosir Agatha Felix',
    itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, item })),
  };
}

function jsonLdFor(page, rendered) {
  const blocks = [{ '@context': 'https://schema.org', ...organizationSchema() }];
  if (page.canonical === '/') {
    blocks.push({
      '@context': 'https://schema.org', '@type': 'WebSite', '@id': SITE.domain + '/#website',
      url: SITE.domain + '/', name: SITE.brand,
      publisher: { '@id': SITE.domain + '/#organization' }, inLanguage: 'id-ID',
    });
    blocks.push(faqSchema(FAQ_ITEMS));
  } else {
    const crumb = { '/produk-standar/': 'Produk Standar', '/produk-custom/': 'Map Custom Logo' }[page.canonical] || page.title;
    blocks.push({
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Beranda', item: SITE.domain + '/' },
        { '@type': 'ListItem', position: 2, name: crumb, item: SITE.domain + page.canonical },
      ],
    });
    if (page.canonical === '/produk-custom/') blocks.push(faqSchema(CUSTOM_FAQ_ITEMS));
    if (page.canonical === '/produk-standar/') blocks.push(productListSchema(rendered.window));
  }
  return blocks;
}

function ldScript(obj) {
  // escape "<" so a stray "</script>" in data can never break out of the tag
  return `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;
}

// The prerendered page is readable before any script runs, so the hydration
// scripts start downloading only after the first frame has been painted, in
// their order (async=false). Requested at parse time they competed with the
// fonts and hero on slow phones, and mobile lab runs counted them against LCP
// (custom page 2.9 s). Links work before hydration: product cards are #hash
// links that open their sheet once React is up. Scripts in `alone` need no
// React (photo zoom works on the prerendered HTML), so they start at the same
// moment but run as soon as they arrive, not after React and every section.
function afterPaintScripts(scripts, alone = []) {
  return `<script>(function(){var s=${JSON.stringify(scripts)};var a=${JSON.stringify(alone)};function go(){a.forEach(function(src){var e=document.createElement('script');e.src=src;document.body.appendChild(e);});s.forEach(function(src){var e=document.createElement('script');e.src=src;e.async=false;document.body.appendChild(e);});}if(window.requestAnimationFrame)requestAnimationFrame(function(){setTimeout(go,0);});else setTimeout(go,0);})();</script>`;
}

function pageHtml(page, ogDim, mediaManifest, rendered, css) {
  const url = SITE.domain + page.canonical;
  const ogImage = SITE.domain + SITE.ogImage;
  const scripts = [
    '/vendor/react.production.min.js',
    '/vendor/react-dom.production.min.js',
    '/_ds_bundle.js',
    ...page.sections.map((s) => `/js/${s}.js`),
    `/js/page-${page.canonical === '/' ? 'index' : page.canonical.replace(/\//g, '')}.js`,
  ];
  // format-detection: iOS Safari turns a phone number in plain text into a link
  // before React hydrates, so the HTML no longer matches and React re-renders
  // the whole page (errors #418, #425, #423). Every number on these pages is a link.
  return `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1"/>
<meta name="format-detection" content="telephone=no"/>
<title>${page.title}</title>
<meta name="description" content="${esc(page.description)}"/>
<link rel="canonical" href="${url}"/>
<meta name="theme-color" content="${SITE.themeColor}"/>
<link rel="icon" type="image/png" href="/assets/favicon.png"/>
<!-- Open Graph (WhatsApp / Facebook / IG share preview) -->
<meta property="og:type" content="website"/>
<meta property="og:site_name" content="${SITE.brand}"/>
<meta property="og:locale" content="${SITE.locale}"/>
<meta property="og:title" content="${esc(page.title)}"/>
<meta property="og:description" content="${esc(page.description)}"/>
<meta property="og:url" content="${url}"/>
<meta property="og:image" content="${ogImage}"/>${ogDim ? `
<meta property="og:image:width" content="${ogDim.w}"/>
<meta property="og:image:height" content="${ogDim.h}"/>` : ''}
<!-- Twitter -->
<meta name="twitter:card" content="summary_large_image"/>
<meta name="twitter:title" content="${esc(page.title)}"/>
<meta name="twitter:description" content="${esc(page.description)}"/>
<meta name="twitter:image" content="${ogImage}"/>
${jsonLdFor(page, rendered).map(ldScript).join('\n')}
${FONT_PRELOADS}
<style>${css}</style>
<style>html { scroll-behavior: smooth; }</style>
${rendered.css}
<script>window.AF_MEDIA=${JSON.stringify(mediaManifest)};</script>
${GTAG_HEAD}
</head>
<body>
<div id="root">${rendered.html}</div>
${afterPaintScripts(scripts, ['/js/af-zoom.js'])}
</body>
</html>
`;
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// ---------------------------------------------------------------------------
//  Build
// ---------------------------------------------------------------------------
// Wipe dist/ contents but KEEP the .git folder, so dist/ can stay a persistent
// deploy repo (GitHub Pages publish folder) across rebuilds.
async function exists(p) {
  try { await fs.access(p); return true; } catch { return false; }
}

// Media slots (school logos, testimonial clips) render a designed placeholder
// until their file is added. The page probes the file before swapping it in, but
// probing a slot that is still empty costs a 404 on every single page view — on
// the ad landing page that was eight wasted round-trips. So drop the attribute
// at build time for anything that does not exist yet; adding the file and
// rebuilding is what turns the slot on.
async function pruneEmptyMediaSlots(htmlPath, baseDir) {
  let html = await fs.readFile(htmlPath, 'utf8');
  let dropped = 0;
  for (const attr of ['data-logo', 'data-video']) {
    const matches = [...html.matchAll(new RegExp(' ' + attr + '="([^"]+)"', 'g'))];
    for (const m of matches.reverse()) {
      if (await exists(path.join(baseDir, m[1]))) continue;
      html = html.slice(0, m.index) + html.slice(m.index + m[0].length);
      dropped++;
    }
  }
  if (dropped) await fs.writeFile(htmlPath, html);
  return dropped;
}

// Same idea for the React pages, which cannot be rewritten as text: hand them a
// manifest of the clips that actually shipped so a card skips the probe.
async function testimoniManifest() {
  const dir = path.join(DIST, 'assets/testimoni');
  try {
    return (await fs.readdir(dir)).filter((f) => /[.](mp4|webm)$/i.test(f)).map((f) => '/assets/testimoni/' + f);
  } catch { return []; }
}

async function cleanDist() {
  try {
    for (const entry of await fs.readdir(DIST)) {
      if (entry === '.git') continue;
      await fs.rm(path.join(DIST, entry), { recursive: true, force: true });
    }
  } catch {
    await fs.mkdir(DIST, { recursive: true });
  }
}

async function build() {
  const t0 = Date.now();
  await cleanDist();
  await fs.mkdir(path.join(DIST, 'js'), { recursive: true });
  await fs.mkdir(path.join(DIST, 'vendor'), { recursive: true });

  // 1. Static assets, styles, tokens
  await fs.cp(path.join(SRC, 'assets'), path.join(DIST, 'assets'), { recursive: true });
  await fs.cp(path.join(SRC, 'images'), path.join(DIST, 'images'), { recursive: true });
  rewritePhotos = await optimizePhotos(DIST);
  await fs.cp(path.join(SRC, 'tokens'), path.join(DIST, 'tokens'), { recursive: true });
  await fs.copyFile(path.join(SRC, 'styles.css'), path.join(DIST, 'styles.css'));

  // 1b. Hand-written pages (ad landing pages) copied verbatim, if present.
  const staticDir = path.join(SRC, 'static');
  if (await exists(staticDir)) {
    await fs.cp(staticDir, DIST, { recursive: true });
  }

  // Inject one shared tag configuration and the self-hosted fonts into each
  // handwritten page.
  const fontHead = `${FONT_PRELOADS}\n<style>${await fontsCss()}</style>`;
  for (const name of ['raporsekolah/index.html', 'raporsekolah/terima-kasih.html', 'kebijakan-privasi/index.html']) {
    const file = path.join(DIST, name);
    const html = await fs.readFile(file, 'utf8');
    if (!html.includes('<!-- AF_FONTS -->')) throw new Error(`${name} lost its <!-- AF_FONTS --> marker`);
    await fs.writeFile(file, html.replace('<!-- AF_GOOGLE_TAG -->', GTAG_HEAD).replace('<!-- AF_FONTS -->', fontHead));
  }
  // srcset copies (name-480.webp, name-800.webp) of the landing page photos and
  // of the WebP photo folders the React pages build a srcset for (afSrcSet in
  // Shell.jsx).
  const variants = [];
  for (const dir of ['raporsekolah/img', 'assets/portfolio', 'assets/products', 'assets/factory']) {
    variants.push(await responsiveVariants(path.join(DIST, dir)));
  }
  const sum = (k) => variants.reduce((a, v) => a + v[k], 0);
  console.log(`  srcset photos: ${sum('count')} narrower copies, ${(sum('after') / 1e3).toFixed(0)} KB (originals ${(sum('before') / 1e3).toFixed(0)} KB)`);

  // 2. Build the shared design-system components from source.
  const bundle = rewriteAssets(await buildComponents(SRC));
  await fs.writeFile(path.join(DIST, '_ds_bundle.js'), bundle);

  // 3. Vendor React + ReactDOM PRODUCTION builds
  const reactDir = path.dirname(fileURLToPath(import.meta.resolve('react/package.json')));
  const reactDomDir = path.dirname(fileURLToPath(import.meta.resolve('react-dom/package.json')));
  await fs.copyFile(path.join(reactDir, 'umd/react.production.min.js'), path.join(DIST, 'vendor/react.production.min.js'));
  await fs.copyFile(path.join(reactDomDir, 'umd/react-dom.production.min.js'), path.join(DIST, 'vendor/react-dom.production.min.js'));

  // 4. Transpile shared section modules
  const sections = {};
  for (const name of ALL_SECTIONS) {
    const src = await fs.readFile(path.join(KIT, `${name}.jsx`), 'utf8');
    sections[name] = await transpileSource(src);
    await fs.writeFile(path.join(DIST, 'js', `${name}.js`), sections[name]);
  }
  for (const name of STATIC_MODULES) {
    const src = await fs.readFile(path.join(KIT, `${name}.jsx`), 'utf8');
    await fs.writeFile(path.join(DIST, 'js', `${name}.js`), await transpileSource(src));
  }

  // 5. Per-page glue + HTML
  const ogDim = await imageSize(path.join(DIST, SITE.ogImage.replace(/^\//, '')));
  const mediaManifest = await testimoniManifest();
  const css = await siteCss();
  for (const page of PAGES) {
    const key = page.canonical === '/' ? 'index' : page.canonical.replace(/\//g, '');
    const glue = await transpileSource(page.glue);
    await fs.writeFile(path.join(DIST, 'js', `page-${key}.js`), glue);
    const rendered = prerender({ bundle, sections: page.sections.map((name) => sections[name]), glue, media: mediaManifest });
    const outPath = path.join(DIST, page.out);
    await fs.mkdir(path.dirname(outPath), { recursive: true });
    await fs.writeFile(outPath, pageHtml(page, ogDim, mediaManifest, rendered, css));
  }

  // 5b. Turn off media slots whose file has not been added yet.
  let pruned = 0;
  for (const sp of STATIC_PAGES) {
    const dir = path.join(DIST, sp.canonical.replace(/^\/|\/$/g, ''));
    const index = path.join(dir, 'index.html');
    if (await exists(index)) pruned += await pruneEmptyMediaSlots(index, dir);
  }

  // 6. SEO + host files
  // Content-Signal (contentsignals.org) tells crawlers how the content may be
  // used: search results, AI answers that cite us (ai-input), and model
  // training (ai-train). All yes (owner, 2026-12-01): the goal is that search
  // engines and AI assistants know and recommend Agatha Felix.
  await fs.writeFile(path.join(DIST, 'robots.txt'),
    `User-agent: *\nContent-Signal: search=yes,ai-input=yes,ai-train=yes\nAllow: /\n\nSitemap: ${SITE.domain}/sitemap.xml\n`);

  // Each URL with the files its content comes from, for <lastmod>.
  const sitemapPages = [
    ...PAGES.map((p) => [p.canonical, p.sections.map((name) => path.join(KIT, `${name}.jsx`))]),
    ...STATIC_PAGES.filter((p) => p.inSitemap).map((p) => [p.canonical, [path.join(SRC, 'static', p.canonical.replace(/^\/|\/$/g, ''))]]),
  ];
  const urls = sitemapPages.map(([canonical, sources]) => {
    const lastmod = lastModified(sources);
    return `  <url>\n    <loc>${SITE.domain}${canonical}</loc>\n${lastmod ? `    <lastmod>${lastmod}</lastmod>\n` : ''}  </url>`;
  }).join('\n');
  await fs.writeFile(path.join(DIST, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);

  // GitHub Pages: disable Jekyll (keeps _ds_bundle.js) + custom domain
  await fs.writeFile(path.join(DIST, '.nojekyll'), '');
  await fs.writeFile(path.join(DIST, 'CNAME'), SITE.cname + '\n');

  // Every file here is written with LF. Without this, a Windows checkout of
  // the gh-pages branch rewrites them to CRLF and `git status` then reports
  // the whole site as modified after every build, which is pure noise.
  await fs.writeFile(path.join(DIST, '.gitattributes'), '* text=auto eol=lf\n');

  // Deploy-repo .gitignore — only OS junk; everything else here IS the site.
  await fs.writeFile(path.join(DIST, '.gitignore'),
    '# Auto-generated. dist/ is the GitHub Pages publish folder; keep everything except OS junk.\n.DS_Store\nThumbs.db\ndesktop.ini\n');

  // Friendly 404 (GitHub Pages serves this for unknown routes)
  await fs.writeFile(path.join(DIST, '404.html'), html404());

  console.log(`✓ Built ${PAGES.length} pages (+${STATIC_PAGES.length} static) + ${ALL_SECTIONS.length} modules to dist/ in ${Date.now() - t0}ms`);
  console.log(`  domain: ${SITE.domain}`);
  console.log(`  media slots: ${mediaManifest.length} clip(s) live, ${pruned} empty slot(s) left as placeholders`);
}

// The day a page's own source files last changed, for the sitemap's <lastmod>:
// the last commit touching them, or today while they hold uncommitted edits.
// A build date on every URL would teach Google to ignore lastmod, so a page
// keeps its date until its content changes. Without git, no lastmod at all.
function lastModified(sources) {
  const rel = sources.map((file) => path.relative(ROOT, file));
  const git = (args) => execFileSync('git', [...args, '--', ...rel], { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  try {
    if (git(['status', '--porcelain'])) return new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Jakarta' });
    const date = git(['log', '-1', '--format=%cs']);
    return /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : null;
  } catch {
    return null;
  }
}

function html404() {
  return `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1"/>
<title>Halaman tidak ditemukan · ${SITE.brand}</title>
<meta name="robots" content="noindex,follow"/>
<link rel="icon" type="image/png" href="/assets/favicon.png"/>
<link rel="stylesheet" href="/styles.css"/>
</head>
<body style="font-family:var(--font-body,sans-serif);background:var(--af-paper,#FFF8EE);color:var(--af-ink,#2B2A28);display:flex;min-height:100vh;align-items:center;justify-content:center;text-align:center;padding:24px;">
<div>
  <a href="/" style="display:inline-block"><img src="/assets/logo-agatha-felix.png" alt="${SITE.brand}, ke Beranda" style="height:64px;margin-bottom:24px"/></a>
  <h1 style="font-family:var(--font-display,sans-serif);font-size:2rem;margin:0 0 8px">Waduh, halamannya nggak ketemu 🙈</h1>
  <p style="margin:0 0 24px">Mungkin link-nya salah ketik. Yuk balik ke beranda.</p>
  <a href="/" style="display:inline-block;background:var(--af-orange,#E8542D);color:#fff;text-decoration:none;font-weight:700;padding:12px 28px;border:2px solid var(--af-ink,#2B2A28);border-radius:999px;box-shadow:0 4px 0 var(--af-ink,#2B2A28)">← Kembali ke Beranda</a>
</div>
</body>
</html>
`;
}

build().catch((err) => { console.error(err); process.exit(1); });
