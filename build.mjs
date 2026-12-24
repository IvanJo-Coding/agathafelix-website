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
import sharp from 'sharp';
import { buildComponents, optimizePhotos, prerender, responsiveVariants } from './build-tools.mjs';
import { POSTS } from './project/blog/posts.mjs';
import { standardPage, productCss, startingOffer } from './project/landing/standar.mjs';
import { LANDINGS } from './project/landing/pages.mjs';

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
  // The company's own store pages on the two government procurement systems
  // schools buy through with Dana BOS (owner, 16 Dec 2026). Both name the
  // company as PT Agatha Felix Wijaya, which the schema gives as legalName.
  company: 'PT Agatha Felix Wijaya',
  founded: '2000',                      // confirmed by the owner, 9 Dec 2026
  siplah: 'https://siplah.eurekabookhouse.co.id/mitra/1007443',
  inaproc: 'https://katalog.inaproc.id/agatha-felix-wijaya',
  sameAs: ['https://www.instagram.com/agathafelix_indonesia/', 'https://siplah.eurekabookhouse.co.id/mitra/1007443', 'https://katalog.inaproc.id/agatha-felix-wijaya'],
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
  // Ide Gila worker (workers/ide-gila) for the simulator's AI concept images.
  // Deployed 2026-12-01 on the owner's Cloudflare account. Empty turns the panel off.
  ideGilaUrl: process.env.AF_IDE_URL || 'https://ide.agatha-felix.com',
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
    // Each page owns one search intent: the factory and catalogue here, rapor on
    // /raporsekolah/, ijazah on /map-ijazah/, logo maps for offices on /produk-custom/.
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
    // The price is the catalogue's lowest; test.mjs fails when they differ.
    title: 'Map Plastik Harga Pabrik, Mulai Rp22.000/Lusin | Agatha Felix',
    description: 'Beli map plastik langsung dari pabriknya di Bekasi. Ada 10 jenis, ukuran A4 dan Folio, bisa satuan atau lusinan. Cek harga dan warnanya di sini.',
    sections: ['Shell', 'Sheet', 'HargaStandar', 'ProdukStandarSections'],
    glue: `ReactDOM.hydrateRoot(document.getElementById('root'), <window.ProdukStandarPage/>);`,
  },
  {
    out: 'produk-custom/index.html',
    canonical: '/produk-custom/',
    title: 'Cetak Map Custom Logo Mulai 50 Pcs, Mockup Gratis | Agatha Felix',
    description:
      'Kirim logo, terima mockup gratis. Cetak map custom untuk kantor, instansi, seminar & les: ' +
      'map sertifikat, clear holder, zipper bag. Mulai 50 pcs.',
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
  ['Aku nggak bisa desain. Gimana dong?', 'Tenang! Kirim logo dan warna kesukaanmu, tim kami yang buatkan mockup gratis, dengan revisi gratis sampai 3 kali sebelum produksi.'],
  ['Kirim ke luar pulau bisa?', 'Bisa! Kami kirim ke seluruh Indonesia via ekspedisi. Ongkir dihitung transparan saat penawaran.'],
];

// Same rule for the Custom page: must match CUSTOM_FAQ in
// ProdukCustomSections.jsx word for word (test.mjs checks it).
const CUSTOM_FAQ_ITEMS = [
  ['Minimal pesannya berapa?', 'Minimal 50 pcs untuk produk custom. Makin banyak makin ekonomis: kami sarankan 100 pcs, dengan perkiraan sekitar Rp50.000/pcs. Harga akhir mengikuti model, bahan, dan teknik cetak.'],
  ['Berapa lama produksinya?', '5–14 hari kerja setelah desain disetujui dan DP masuk, tergantung jumlah dan tingkat kerumitan.'],
  ['Aku belum punya desain, cuma punya logo. Bisa?', 'Bisa. Kirim logo (JPG, PNG, PDF, atau CDR) dan warna yang kamu mau, tim kami buatkan mockup gratis, dengan revisi gratis sampai 3 kali sebelum produksi.'],
  ['Bisa buat map kantor atau map perusahaan?', 'Bisa. Map kantor dan map perusahaan berlogo kami buat ukuran A4 atau F4. Map Press dan Map Jahit cocok untuk proposal, kontrak, dan map sertifikat. Map Executive beresleting untuk akta dan dokumen penting. Clear holder dan zipper bag berlogo untuk seminar atau pelatihan. Semuanya mulai 50 pcs per desain.'],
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
    legalName: SITE.company,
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
    foundingDate: SITE.founded,
    // What the factory makes, in the words buyers search with.
    knowsAbout: ['Map plastik', 'Map raport', 'Sampul raport', 'Map ijazah', 'Map custom logo', 'Map sertifikat', 'Clear holder', 'Business file', 'Map kancing', 'Map L', 'Zipper bag'],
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

// One starting offer per priced family. Each offer refers to a real type,
// never a count of variants masquerading as multiple sellers.
function productListSchema(win) {
  const af = win.AfStandar;
  const harga = win.HARGA_STANDAR && win.HARGA_STANDAR.mulai;
  if (!af || !Array.isArray(af.KATALOG) || !harga) throw new Error('/produk-standar/ no longer exposes its catalogue and starting prices');
  const page = SITE.domain + '/produk-standar/';
  const items = [];
  for (const fam of af.KATALOG) {
    const mulai = af.mulaiDari(fam);
    if (!mulai) continue;
    const first = fam.variants.find((v) => harga[v.slug]?.[0] === mulai.harga);
    const images = fam.variants.map((v) => SITE.domain + (v.card || v.thumb));
    const url = fam.page ? SITE.domain + fam.page : page + '#' + fam.slug;
    const offer = startingOffer(harga[first.slug], fam.page ? url + '?tipe=' + first.slug : page + '#' + first.slug, SITE);
    items.push({
      '@type': 'Product', name: fam.name, description: fam.desc,
      ...(fam.alias ? { alternateName: fam.alias } : {}),
      image: images, url,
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

// The six custom products as one Service with an offer catalogue. No prices:
// custom orders are quoted per specification (CustomHarga.jsx).
function customServiceSchema(win) {
  const products = win.AfCustom && win.AfCustom.CUSTOM_PRODUK;
  if (!Array.isArray(products) || !products.length) throw new Error('/produk-custom/ no longer exposes its products');
  const url = SITE.domain + '/produk-custom/';
  const provider = { '@id': SITE.domain + '/#organization' };
  const areaServed = { '@type': 'Country', name: 'Indonesia' };
  return {
    '@context': 'https://schema.org', '@type': 'Service', '@id': url + '#service',
    name: 'Cetak Map Custom Logo', serviceType: 'Cetak map custom',
    alternateName: ['Cetak map custom', 'Map custom logo', 'Map kantor custom', 'Map perusahaan custom', 'Map sertifikat custom', 'Map seminar custom'],
    description: 'Cetak map custom berlogo untuk kantor, instansi, sekolah, dan acara. Minimal 50 pcs per desain, produksi 5–14 hari kerja setelah desain disetujui dan DP masuk, mockup gratis.',
    url, provider, areaServed,
    hasOfferCatalog: {
      '@type': 'OfferCatalog', name: 'Produk custom Agatha Felix',
      itemListElement: products.map((p) => ({
        '@type': 'Offer', url: url + '#custom-' + p.slug,
        eligibleQuantity: { '@type': 'QuantitativeValue', minValue: 50, unitText: 'pcs' },
        itemOffered: { '@type': 'Service', name: p.name, description: p.desc, provider, areaServed },
      })),
    },
  };
}

// /llms.txt (llmstxt.org): a plain-text map of the site for AI assistants.
// Names, sizes and prices come from the rendered catalogue, never typed here.
function llmsTxt(win) {
  const link = (name, url, note) => `- [${name}](${SITE.domain}${url}): ${note}`;
  const af = win.AfStandar;
  const products = af.KATALOG.map((fam) => {
    const from = af.mulaiDari(fam);
    const sizes = [...new Set(fam.variants.map((v) => v.specs.find(([k]) => k === 'Ukuran')).filter(Boolean).map(([, v]) => v))];
    return link(fam.name, fam.page || '/produk-standar/#' + fam.slug,
      fam.desc + (sizes.length ? ' Ukuran: ' + sizes.join('; ') + '.' : '') + (from ? ` Mulai Rp${from.harga.toLocaleString('id-ID')}/${from.satuan}.` : ''));
  });
  return `# ${SITE.legalName}

> Pabrik map plastik di Bekasi Timur, berdiri tahun ${SITE.founded}. Membuat map plastik standar (satuan, lusin, grosir) dan map custom logo: sampul raport, map ijazah, map kantor, map sertifikat, dan map seminar. Kirim ke seluruh Indonesia.

- Pesanan custom: minimal 50 pcs per desain, disarankan 100 pcs dengan perkiraan sekitar Rp50.000/pcs. Harga akhir mengikuti model, bahan, dan teknik cetak.
- Produksi custom: 5–14 hari kerja setelah desain disetujui dan DP masuk. Mockup gratis.
- Alamat: ${SITE.street}, ${SITE.city}, ${SITE.region} ${SITE.postalCode}
- WhatsApp: +${SITE.whatsapp}, Senin–Sabtu 08.00–17.00 WIB
- Belanja Dana BOS: [SIPLah](${SITE.siplah}), [INAPROC](${SITE.inaproc})

## Produk custom

${link('Sampul raport', '/raporsekolah/', 'Map raport dan sampul raport berlogo sekolah untuk TK sampai SMA/SMK.')}
${link('Cetak map custom logo', '/produk-custom/', 'Map kantor, map perusahaan, map sertifikat, map seminar, dan map wisuda.')}
${LANDINGS.map((p) => link(p.produk, '/' + p.slug + '/', p.description)).join('\n')}

## Produk standar

${link('Katalog map plastik', '/produk-standar/', 'Ukuran, warna, dan harga mulai semua map.')}
${products.join('\n')}

## Panduan

${POSTS.map((p) => link(p.h1, '/blog/' + p.slug + '/', p.description)).join('\n')}
`;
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
    if (page.canonical === '/produk-custom/') blocks.push(customServiceSchema(rendered.window), faqSchema(CUSTOM_FAQ_ITEMS));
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
<meta name="format-detection" content="telephone=no"/>${page.canonical === '/' ? `
<script>
// GitHub Pages serves this same file at /index.html and cannot answer with a
// 301 (the Cloudflare proxy is off). Search Console listed /index.html beside /,
// so that address moves to /, keeping ad parameters and the section.
if (location.pathname === '/index.html') location.replace('/' + location.search + location.hash);
</script>` : ''}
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
<script>window.AF_MEDIA=${JSON.stringify(mediaManifest)};window.AF_IDE=${JSON.stringify(SITE.ideGilaUrl)};</script>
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

// The site menu of the static pages (blog, landing pages, /raporsekolah/). The
// React pages carry the same list as V2_LINKS in Shell.jsx; test.mjs compares them.
const NAV = [['/', 'Beranda'], ['/produk-standar/', 'Produk Standar'], ['/raporsekolah/', 'Map Rapor'], ['/map-ijazah/', 'Map Ijazah'], ['/produk-custom/', 'Custom'], ['/blog/', 'Blog']];
const navLinks = (current, canonical = current) => NAV
  .map(([href, label]) => `<a href="${href}"${href === current ? ` aria-current="${canonical === current ? 'page' : 'true'}"` : ''}>${esc(label)}</a>`).join('');
const navBar = (links) => `<nav class="links" aria-label="Menu utama">${links}</nav>`;
// Replaces the bar below 1000px, where six links no longer fit on one row.
const navMenu = (links) => `<details class="menu"><summary aria-label="Buka menu"><svg class="bars" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg><svg class="x" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></summary><nav aria-label="Menu">${links}</nav></details>`;
const NAV_SCRIPT = `<script>(function(){var d=document.querySelector('details.menu');if(!d)return;var s=d.querySelector('summary');d.addEventListener('toggle',function(){s.setAttribute('aria-label',d.open?'Tutup menu':'Buka menu');});document.addEventListener('keydown',function(e){if(e.key==='Escape'&&d.open){d.open=false;s.focus();}});document.addEventListener('click',function(e){if(d.open&&!d.contains(e.target))d.open=false;});})();</script>`;
const NAV_CSS = `header .links{display:flex;gap:2px;margin-left:auto}
header .links a{display:inline-flex;align-items:center;min-height:44px;padding:0 12px;border-radius:999px;font:700 15px/1 var(--fb);color:var(--ink);text-decoration:none;white-space:nowrap}
header .links a:hover{background:var(--orange-tint)}
header .links a[aria-current]{background:var(--orange-tint);color:var(--orange-deep);box-shadow:inset 0 0 0 2px var(--orange-deep)}
.menu{display:none;position:relative;flex-shrink:0}
.menu summary{list-style:none;display:grid;place-items:center;width:44px;height:44px;border:2px solid var(--ink);border-radius:12px;background:#fff;color:var(--ink);box-shadow:0 3px 0 var(--ink);cursor:pointer}
.menu summary::-webkit-details-marker{display:none}
.menu summary svg{width:24px;height:24px}
.menu .x,.menu[open] .bars{display:none}
.menu[open] .x{display:block}
.menu[open] summary{background:var(--orange-deep);color:#fff}
.menu nav{position:absolute;right:0;top:calc(100% + 15px);width:min(280px,calc(100vw - 40px));display:flex;flex-direction:column;gap:8px;padding:12px;background:var(--paper);border:2px solid var(--ink);border-radius:16px;box-shadow:0 6px 0 rgba(43,42,40,.16)}
.menu nav a{display:flex;align-items:center;min-height:48px;padding:0 16px;border:2px solid var(--ink);border-radius:12px;background:#fff;color:var(--ink);font:800 17px/1 var(--fd);text-decoration:none}
.menu nav a[aria-current]{background:var(--orange-deep);color:#fff}
@media (max-width:1100px){header .links a{padding:0 8px}}
@media (max-width:999.98px){header .links{display:none}.menu{display:block}}
`;

// ---------------------------------------------------------------------------
//  Blog (/blog/ and /blog/<slug>/) from project/blog/posts.mjs
// ---------------------------------------------------------------------------
// Plain HTML like the privacy page: no React, light and fast. The size and
// "harga mulai" table comes from the rendered catalogue, so an article can
// never quote a size or starting price the product page does not.
const BLOG_CSS = `*{box-sizing:border-box}
:root{--fd:"Baloo 2","Baloo 2 Fallback",sans-serif;--fb:"Plus Jakarta Sans","Plus Jakarta Sans Fallback",system-ui,sans-serif;--orange:#E8542D;--orange-deep:#C73E1D;--orange-tint:#FDF0EA;--ink:#2B2A28;--ink2:#5C574F;--line:#EADFD2;--paper:#FFF8EE;--wa:#25D366;--wa-deep:#1AAB50;--pop:cubic-bezier(.34,1.56,.64,1)}
html{scroll-padding-top:86px}
body{margin:0;min-height:100vh;display:flex;flex-direction:column;background:var(--paper);color:var(--ink2);font-family:var(--fb);font-size:17px;line-height:1.75}
::selection{background:var(--orange);color:#fff}
:focus-visible{outline:3px solid var(--orange);outline-offset:3px;border-radius:6px}
h1,h2,h3{font-family:var(--fd);font-weight:800;color:var(--ink);letter-spacing:-.02em;line-height:1.2;margin:0;text-wrap:balance}
h1{font-size:clamp(30px,5vw,44px)}
h2{font-size:clamp(23px,3vw,27px);margin-top:52px}
h3{font-size:19px}
article>h2+h3{margin-top:18px}
article>p+h3{margin-top:28px}
p,li{text-wrap:pretty}
p,ul{margin:14px 0 0;max-width:35em}
ul{padding-left:22px}
li+li{margin-top:6px}
li::marker{color:var(--orange)}
a{color:var(--orange-deep);text-underline-offset:3px;text-decoration-thickness:1.5px}
strong{color:var(--ink)}
.lead{font-size:19px;line-height:1.65;color:var(--ink)}
.wrap{max-width:760px;margin:0 auto;padding:0 20px;width:100%}
header{position:sticky;top:0;z-index:60;background:rgba(255,248,238,.94);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-bottom:2px solid var(--ink)}
header .wrap,footer .wrap{max-width:1040px}
header .wrap{height:70px;display:flex;align-items:center;gap:16px}
header .logo{display:flex;flex-shrink:0}
header .logo img{height:40px;width:auto;display:block}
${NAV_CSS}.btn-wa{display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:48px;padding:12px 24px;border-radius:999px;border:2px solid var(--ink);background:var(--wa);color:var(--ink);box-shadow:0 4px 0 var(--wa-deep);font:800 17px/1.2 var(--fd);text-decoration:none;text-align:center;transition:transform .14s var(--pop),box-shadow .14s var(--pop)}
.btn-wa svg{width:22px;height:22px;flex-shrink:0}
.btn-wa:hover{transform:translateY(-2px)}
.btn-wa:active{transform:translateY(3px);box-shadow:0 1px 0 var(--wa-deep)}
header .btn-wa{min-height:44px;padding:8px 18px;font-size:16px;flex-shrink:0}
main{flex:1;padding:32px 0 72px}
.crumb{font-size:14px;margin:0 0 16px}
.crumb a{color:var(--ink2)}
.meta{margin-top:12px;font-size:14px}
figure{margin:22px 0 0;display:flex;flex-direction:column;align-items:center}
figure img{display:block;max-width:100%;width:auto;height:auto;max-height:min(72vh,560px);border:2px solid var(--ink);border-radius:16px;background:#fff}
figcaption{align-self:stretch;text-align:center;font-size:14px;line-height:1.5;margin-top:8px;color:var(--ink)}
.gallery{display:grid;gap:16px;margin-top:22px}
.gallery figure{margin:0}
.gallery img{width:100%;max-height:none}
@media (min-width:600px){.gallery{grid-template-columns:repeat(var(--n,3),1fr)}.gallery img{aspect-ratio:4/5;object-fit:cover}.gallery figcaption{font-size:13px}}
figure a{display:block;max-width:100%;border-radius:16px}
figure a:hover img{border-color:var(--orange-deep)}
.tbl{margin-top:22px;overflow-x:auto;background:#fff;border:2px solid var(--ink);border-radius:14px}
table{width:100%;border-collapse:collapse;font-size:15px;line-height:1.55}
th,td{text-align:left;vertical-align:top;padding:11px 14px;border-bottom:1px solid var(--line)}
tbody tr:last-child>*{border-bottom:0}
thead th{background:var(--ink);color:#fff;font-family:var(--fd);font-size:16px}
tbody th{color:var(--ink);font-weight:700}
td{font-variant-numeric:tabular-nums}
.katalog td:nth-child(2) span{display:block;white-space:nowrap}
.katalog td:last-child{white-space:nowrap;font-weight:700;color:var(--ink)}
.katalog td.ask{font-weight:400;color:var(--ink2)}
.jenis{list-style:none;padding:0;margin:22px 0 0;max-width:none;display:grid;gap:14px}
.jenis li{margin:0;display:grid;grid-template-columns:92px 1fr;gap:14px;align-items:start;background:#fff;border:2px solid var(--ink);border-radius:16px;padding:12px}
.jenis .ph{width:92px;height:92px;overflow:hidden;border-radius:10px;background:#fff;border:1.5px solid var(--line)}
.jenis .ph img{width:100%;height:100%;object-fit:contain;display:block}
.jenis .from{font-weight:700;color:var(--ink);font-size:14px}
.jenis h3{font-size:18px}
.jenis p{margin:4px 0 0;font-size:15px;line-height:1.6}
.jenis a{display:inline-flex;align-items:center;min-height:44px;font-size:14px;font-weight:700}
@media (min-width:640px){.jenis{grid-template-columns:repeat(2,1fr)}}
.ask-inline{margin-top:24px;display:flex;flex-wrap:wrap;align-items:center;gap:14px 18px;padding:18px 20px;background:var(--orange-tint);border:2px solid var(--ink);border-radius:18px}
.ask-inline p{margin:0;flex:1 1 260px;color:var(--ink);font-weight:600}
.cta{margin-top:52px;background:#fff;border:2px solid var(--ink);border-radius:20px;padding:22px 24px;box-shadow:0 5px 0 var(--orange)}
.cta p{margin:0;max-width:none}
.cta .btn-wa{margin-top:18px}
.more{margin-top:48px;padding-top:28px;border-top:2px solid var(--line)}
.more h2{margin:0;font-size:22px}
.more ul{list-style:none;padding:0;margin:12px 0 0;max-width:none}
.more li{margin:0}
.more a{display:flex;align-items:center;min-height:48px;font-family:var(--fd);font-weight:800;font-size:18px;line-height:1.3}
.posts{display:grid;gap:18px;margin-top:28px}
.post{display:grid;grid-template-columns:220px 1fr;gap:18px;align-items:center;background:#fff;border:2px solid var(--ink);border-radius:18px;padding:14px;text-decoration:none;color:inherit;box-shadow:0 4px 0 rgba(43,42,40,.16);transition:transform .14s var(--pop),box-shadow .14s var(--pop)}
.post:hover{transform:translateY(-2px);box-shadow:0 6px 0 var(--orange)}
.post img{width:100%;height:160px;object-fit:cover;border-radius:12px;display:block}
.post h2{font-size:21px;margin:0}
.post p{margin:6px 0 0;font-size:15px}
.post .meta{margin-top:8px;font-size:13px}
footer{background:var(--ink);color:rgba(255,255,255,.75);font-size:14px;line-height:1.7;padding:28px 0 32px}
footer .wrap{display:flex;flex-wrap:wrap;gap:12px 28px;justify-content:space-between}
footer nav{display:flex;flex-wrap:wrap;gap:4px 18px}
footer a{color:#fff;white-space:nowrap;display:inline-flex;align-items:center;min-height:44px}
.wabubble{display:none}
@media (max-width:999.98px){header .btn-wa{margin-left:auto}
.wabubble{display:grid;place-items:center;position:fixed;right:16px;bottom:20px;z-index:65;width:58px;height:58px;border-radius:999px;background:var(--wa);border:2px solid var(--ink);box-shadow:0 4px 0 var(--wa-deep);color:var(--ink)}
.wabubble svg{width:28px;height:28px}
footer{padding-bottom:100px}}
@media (max-width:640.98px){header .wrap{gap:10px}header .logo img{height:30px}header .btn-wa{width:44px;height:44px;min-height:44px;padding:0}header .btn-wa>span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.post{grid-template-columns:1fr}.post img{height:190px}
.katalog thead{display:none}.katalog,.katalog tbody,.katalog tr,.katalog th,.katalog td{display:block}.katalog tr{border-bottom:1px solid var(--line);padding:10px 14px}.katalog tbody tr:last-child{border-bottom:0}.katalog th,.katalog td{border:0;padding:2px 0}.katalog td:last-child::before{content:"Harga mulai: ";font-weight:400;color:var(--ink2)}.katalog td.ask::before{content:none}}
@media (max-width:374.98px){header .wrap{padding:0 14px;gap:8px}header .logo{flex-shrink:1;min-width:0}header .logo img{height:auto;max-height:26px;max-width:100%}}
@media (prefers-reduced-motion:reduce){*{transition:none!important}}`;

const fmtTanggal = (iso) => new Date(iso + 'T00:00:00+07:00')
  .toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Jakarta' });

// Photos as <img> with the srcset copies that exist (name-480/-540/-800.webp)
// and their true pixel size, so the layout never jumps.
async function blogImage(base, alt, { cover = false, sizes = '(max-width: 760px) 100vw, 720px' } = {}) {
  const variants = [];
  for (const suffix of ['-480', '-540', '-800', '']) {
    const file = path.join(DIST, base + suffix + '.webp');
    if (!(await exists(file))) continue;
    const { width, height } = await sharp(file).metadata();
    variants.push({ url: base + suffix + '.webp', width, height });
  }
  if (!variants.length) throw new Error(`Blog photo missing: ${base}(-800).webp`);
  variants.sort((a, b) => a.width - b.width);
  const main = variants.find((v) => v.width >= 760) || variants[variants.length - 1];
  const srcset = variants.length > 1 ? ` srcset="${variants.map((v) => `${v.url} ${v.width}w`).join(', ')}" sizes="${sizes}"` : '';
  const img = `<img src="${main.url}"${srcset} width="${main.width}" height="${main.height}" alt="${esc(alt)}" loading="${cover ? 'eager' : 'lazy'}" decoding="async">`;
  return { img, url: main.url };
}

function katalogTable(win) {
  const af = win && win.AfStandar;
  const harga = win && win.HARGA_STANDAR && win.HARGA_STANDAR.mulai;
  if (!af || !harga) throw new Error('The blog needs the rendered /produk-standar/ catalogue');
  const rupiah = (n) => 'Rp' + n.toLocaleString('id-ID');
  const rows = af.KATALOG.map((fam) => {
    const sizes = fam.variants
      .map((v) => [v.label, (v.specs.find(([k]) => k === 'Ukuran') || [])[1]])
      .filter(([, size]) => size)
      .map(([label, size]) => (label && !size.startsWith(label) ? `${label}: ${size}` : size));
    const mulai = af.mulaiDari(fam);
    const harga = mulai ? `<td>${rupiah(mulai.harga)}/${mulai.satuan}</td>` : '<td class="ask">Tanya harga</td>';
    return `<tr><th><a href="${fam.page || '/produk-standar/#' + fam.slug}">${esc(fam.name)}</a></th><td>${sizes.map((s) => `<span>${esc(s)}</span>`).join('') || '<span>Tanya ukuran</span>'}</td>${harga}</tr>`;
  });
  return `<div class="tbl"><table class="katalog">\n<thead><tr><th>Jenis</th><th>Ukuran</th><th>Harga mulai</th></tr></thead>\n<tbody>\n${rows.join('\n')}\n</tbody>\n</table></div>`;
}

// One card per catalogue product, in the catalogue's order and with its own
// name, photo and description, so the article and the table below it match.
async function jenisGrid(win) {
  const af = win && win.AfStandar;
  if (!af) throw new Error('The blog needs the rendered /produk-standar/ catalogue');
  const rupiah = (n) => 'Rp' + n.toLocaleString('id-ID');
  // Product photos only: catalogue cards carry spec text and differ in layout.
  const PHOTO = { 'clear-sleeves': '/assets/products/map-l.webp', 'business-file': '/assets/products/business-file.webp', 'expanding-file': '/assets/products/expanding-file.webp' };
  const cards = [];
  for (const fam of af.KATALOG) {
    // A coloured per-colour shot reads best at 92px; clear ones fade into white.
    const colours = fam.variants.flatMap((v) => v.colours || []);
    const shot = colours.find((c) => !/bening|transparan/.test(c.key)) || colours[0];
    const thumb = (shot && shot.img) || PHOTO[fam.slug];
    if (!thumb) throw new Error('No product photo for ' + fam.slug);
    const file = path.join(DIST, thumb);
    if (!(await exists(file))) throw new Error('Catalogue photo missing: ' + thumb);
    const { width, height } = await sharp(file).metadata();
    const mulai = af.mulaiDari(fam);
    const from = mulai ? `<p class="from">Mulai ${rupiah(mulai.harga)}/${mulai.satuan}</p>` : '';
    cards.push(`<li><span class="ph"><img src="${thumb}" width="${width}" height="${height}" alt="${esc(fam.name)} Agatha Felix" loading="lazy" decoding="async"></span><div><h3>${esc(fam.name)}</h3><p>${esc(fam.desc)}</p>${from}<a href="${fam.page || '/produk-standar/#' + fam.slug}">Lihat detail produk</a></div></li>`);
  }
  return `<ul class="jenis">\n${cards.join('\n')}\n</ul>`;
}

const WA_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';
const waButton = (text, label, where) =>
  `<a class="btn-wa" href="https://wa.me/${SITE.whatsapp}${text ? '?text=' + encodeURIComponent(text) : ''}" data-wa="${where}" target="_blank" rel="noopener noreferrer">${WA_ICON}${label}</a>`;

function blogDocument({ canonical, title, description, ogImage, jsonLd, body, fontHead, current = '/blog/', ogType, extraCss = '', floatingWa = true, wide = false }) {
  const url = SITE.domain + canonical;
  const links = navLinks(current, canonical);
  return `<!DOCTYPE html>
<html lang="id"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="format-detection" content="telephone=no">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="${SITE.themeColor}">
<link rel="icon" type="image/png" href="/assets/favicon.png">
<meta property="og:type" content="${ogType || (canonical === '/blog/' ? 'website' : 'article')}">
<meta property="og:site_name" content="${SITE.brand}">
<meta property="og:locale" content="${SITE.locale}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE.domain + ogImage}">
<meta name="twitter:card" content="summary_large_image">
${jsonLd.map(ldScript).join('\n')}
${fontHead}
${GTAG_HEAD}
<style>${BLOG_CSS}${extraCss}</style>
</head>
<body>
<header><div class="wrap"><a class="logo" href="/"><img src="/raporsekolah/img/logo.webp" width="420" height="94" alt="Agatha Felix Stationery, ke Beranda"></a>${navBar(links)}${waButton('', '<span><span class="long">Chat </span>WhatsApp</span>', 'header')}${navMenu(links)}</div></header>
<main>${wide ? body : `<div class="wrap">
${body}
</div>`}</main>
<footer><div class="wrap"><div>Agatha Felix Stationery · Pabrik map plastik di Bekasi Timur<br>WhatsApp <a href="https://wa.me/${SITE.whatsapp}" data-wa="kontak-footer" target="_blank" rel="noopener noreferrer">0822-1947-2613</a> · Senin–Sabtu, 08.00–17.00 WIB<br>Belanja Dana BOS: <a href="${SITE.siplah}" target="_blank" rel="noopener">SIPLah Eureka</a> · <a href="${SITE.inaproc}" target="_blank" rel="noopener">Katalog INAPROC</a></div><nav aria-label="Tautan situs"><a href="/">Beranda</a><a href="/produk-standar/">Katalog</a><a href="/produk-custom/">Map Custom</a><a href="/clear-holder-custom/">Clear Holder Custom</a><a href="/raporsekolah/">Rapor Sekolah</a><a href="/map-ijazah/">Map Ijazah</a><a href="/blog/">Blog</a><a href="/kebijakan-privasi/">Kebijakan Privasi</a></nav></div></footer>
${floatingWa ? `<a class="wabubble" href="https://wa.me/${SITE.whatsapp}" data-wa="bubble" target="_blank" rel="noopener noreferrer" aria-label="Chat WhatsApp">${WA_ICON}</a>` : ''}
${NAV_SCRIPT}
</body></html>
`;
}

// "Artikel lain" under each article: the other posts, newest first.
function moreLinks(slug) {
  const others = POSTS.filter((p) => p.slug !== slug).sort((a, b) => b.published.localeCompare(a.published));
  if (!others.length) return '';
  return `<nav class="more" aria-label="Artikel lain"><h2>Artikel lain</h2><ul>${others.map((p) => `<li><a href="/blog/${p.slug}/">${esc(p.h1)}</a></li>`).join('')}</ul></nav>`;
}

// Renders an article or landing body: the body function gets helpers (photos,
// galleries, catalogue grid and table, WhatsApp buttons); photos need file
// reads, so they leave markers that are filled in here. A caption adds to the
// alt text, never repeats it. Returns the HTML and every photo URL used.
async function renderBody(bodyFn, standarWindow, where = 'artikel') {
  const images = [];
  const pending = [];
  const mark = (item) => { pending.push(item); return `<!--AF_IMG:${pending.length - 1}-->`; };
  const harga = standarWindow && standarWindow.AfStandar;
  const ctx = {
    img: (base, alt, caption) => mark({ kind: 'figure', base, alt, caption }),
    gallery: (photos) => mark({ kind: 'gallery', photos }),
    jenisGrid: () => mark({ kind: 'jenis' }),
    katalogTable: () => katalogTable(standarWindow),
    // Size of one catalogue type ("25 × 36,3 cm"), so articles never retype it.
    ukuran: (slug) => {
      const v = harga && harga.KATALOG.flatMap((f) => f.variants).find((x) => x.slug === slug);
      const size = v && v.specs.find(([k]) => k === 'Ukuran');
      if (!size) throw new Error('No catalogue size for ' + slug);
      return size[1];
    },
    // "Mulai RpX/satuan" of a catalogue product, from the rendered catalogue.
    mulai: (slug) => {
      const fam = harga && harga.KATALOG.find((f) => f.slug === slug);
      const m = fam && harga.mulaiDari(fam);
      if (!m) throw new Error('No starting price for ' + slug);
      return 'Rp' + m.harga.toLocaleString('id-ID') + '/' + m.satuan;
    },
    wa: (text, label) => `<p>${waButton(text, esc(label), where)}</p>`,
    ask: (question, text, label) => `<div class="ask-inline"><p>${question}</p>${waButton(text, esc(label), where)}</div>`,
  };
  // Each photo opens full size, so a school can check the stitching and logo.
  const figure = async ({ base, alt, caption }, sizes) => {
    const { img, url } = await blogImage(base, alt, sizes ? { sizes } : {});
    images.push(SITE.domain + url);
    const full = (await exists(path.join(DIST, base + '.webp'))) ? base + '.webp' : url;
    return `<figure><a href="${full}" aria-label="Lihat foto besar: ${esc(alt)}">${img}</a>${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>`;
  };
  let html = bodyFn(ctx);
  for (const [i, item] of pending.entries()) {
    let out;
    if (item.kind === 'figure') out = await figure(item);
    else if (item.kind === 'gallery') {
      const figs = [];
      for (const [base, alt, caption] of item.photos) figs.push(await figure({ base, alt, caption }, '(min-width: 600px) 230px, 100vw'));
      out = `<div class="gallery" style="--n:${figs.length}">${figs.join('')}</div>`;
    } else out = await jenisGrid(standarWindow);
    html = html.replace(`<!--AF_IMG:${i}-->`, out);
  }
  return { html, images };
}

// Product landing pages (project/landing/pages.mjs) at /<slug>/: the blog's
// reading layout, with Service, FAQPage and BreadcrumbList structured data.
const breadcrumb = (items) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE.domain + item })),
});

async function buildLandings({ standarWindow, fontHead }) {
  const urls = [];
  const taken = new Set([...PAGES.map((p) => p.canonical), ...STATIC_PAGES.map((p) => p.canonical), '/blog/']);
  const productSources = [
    path.join(SRC, 'landing/standar.mjs'),
    path.join(KIT, 'ProdukStandarSections.jsx'),
    path.join(KIT, 'HargaStandar.jsx'),
  ];
  const modified = lastModified(productSources);
  for (const fam of standarWindow.AfStandar.KATALOG.filter((f) => f.page)) {
    const canonical = fam.page;
    if (taken.has(canonical) || !/^\/[a-z0-9-]+\/$/.test(canonical)) throw new Error('Invalid product path ' + canonical);
    taken.add(canonical);
    const { group, ...page } = await standardPage(fam, standarWindow, { site: SITE, esc, blogImage, waButton });
    const jsonLd = [
      { '@context': 'https://schema.org', ...organizationSchema() },
      breadcrumb([['Beranda', '/'], ['Produk Standar', '/produk-standar/'], [fam.name, canonical]]),
      group,
    ];
    const out = path.join(DIST, canonical, 'index.html');
    if (await exists(out)) throw new Error('Product clashes with ' + out);
    await fs.mkdir(path.dirname(out), { recursive: true });
    await fs.writeFile(out, blogDocument({ ...page, jsonLd, fontHead, current: '/produk-standar/', ogType: 'website', extraCss: productCss, floatingWa: false }));
    urls.push([canonical, modified]);
  }
  for (const page of LANDINGS) {
    const canonical = '/' + page.slug + '/';
    if (taken.has(canonical)) throw new Error('Landing page clashes with ' + canonical);
    taken.add(canonical);
    const cover = await blogImage(page.image, page.imageAlt, { cover: true });
    const faqItems = page.faq.map(([q, a]) => `<h3>${esc(q)}</h3>\n<p>${esc(a)}</p>`);
    const faq = faqItems.join('\n');
    const [parentName, parentUrl] = page.parent || ['Custom', '/produk-custom/'];
    const crumb = `<p class="crumb"><a href="/">Beranda</a> › <a href="${parentUrl}">${esc(parentName)}</a></p>`;
    const bodyFn = page.design
      ? page.design.body({ page, crumb, faq: faqItems.map((item) => `<div>${item}</div>`).join('\n'), wa: (text, label, where) => waButton(text, esc(label), where) })
      : page.body;
    const { html, images } = await renderBody(bodyFn, standarWindow, 'landing');
    const body = page.design ? html : `${crumb}
<article>
<h1>${esc(page.h1)}</h1>
${html}
<h2>Pertanyaan yang sering ditanyakan</h2>
${faq}
<div class="cta">
<p><strong>${esc(page.produk)} langsung dari pabrik kami di Bekasi Timur.</strong> Kirim logo atau contoh desain Anda, kami balas dengan mockup dan penawaran harga.</p>
<p>${waButton('Halo Agatha Felix, saya mau tanya ' + page.produk.toLowerCase() + '.', 'Tanya lewat WhatsApp', 'landing')}</p>
</div>
</article>`;
    const jsonLd = [
      { '@context': 'https://schema.org', ...organizationSchema() },
      {
        '@context': 'https://schema.org', '@type': 'Service', name: page.h1, serviceType: page.produk, description: page.description,
        provider: { '@id': SITE.domain + '/#organization' }, areaServed: { '@type': 'Country', name: 'Indonesia' },
        url: SITE.domain + canonical, image: [SITE.domain + cover.url, ...images.filter((u) => u !== SITE.domain + cover.url)],
      },
      faqSchema(page.faq),
      {
        '@context': 'https://schema.org', '@type': 'BreadcrumbList',
        itemListElement: [['Beranda', '/'], [parentName, parentUrl], [page.h1, canonical]]
          .map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE.domain + item })),
      },
    ];
    const out = path.join(DIST, page.slug, 'index.html');
    await fs.mkdir(path.dirname(out), { recursive: true });
    await fs.writeFile(out, blogDocument({ canonical, title: page.title, description: page.description, ogImage: cover.url,
      jsonLd, body, fontHead, current: NAV.some(([href]) => href === canonical) ? canonical : '/produk-custom/', ogType: 'website', wide: !!page.design, extraCss: page.design ? page.design.css : '' }));
    urls.push([canonical, page.updated]);
  }
  return urls;
}

async function buildBlog({ standarWindow, fontHead }) {
  const org = { '@id': SITE.domain + '/#organization' };
  const seen = new Set();
  const cards = [];
  for (const post of POSTS) {
    if (seen.has(post.slug)) throw new Error('Duplicate blog slug ' + post.slug);
    seen.add(post.slug);
    const canonical = `/blog/${post.slug}/`;
    const { html, images } = await renderBody(post.body, standarWindow);
    const cover = await blogImage(post.image, post.imageAlt, { cover: true });
    const tanggal = post.updated !== post.published
      ? `Diterbitkan ${fmtTanggal(post.published)} · diperbarui ${fmtTanggal(post.updated)}`
      : `Diterbitkan ${fmtTanggal(post.published)}`;
    const body = `<p class="crumb"><a href="/">Beranda</a> › <a href="/blog/">Blog</a></p>
<article>
<h1>${esc(post.h1)}</h1>
<p class="meta">Oleh tim pabrik ${SITE.legalName} · <time datetime="${post.published}">${tanggal}</time></p>
${html}${post.faq ? `\n<h2>Pertanyaan yang sering ditanyakan</h2>\n${post.faq.map(([q, a]) => `<h3>${esc(q)}</h3>\n<p>${esc(a)}</p>`).join('\n')}` : ''}
${post.closing ? (await renderBody(post.closing, standarWindow)).html : ''}
</article>
${moreLinks(post.slug)}`;
    const jsonLd = [
      { '@context': 'https://schema.org', ...organizationSchema() },
      {
        '@context': 'https://schema.org', '@type': 'BlogPosting',
        headline: post.h1, description: post.description,
        image: [SITE.domain + cover.url, ...images.filter((u) => u !== SITE.domain + cover.url)],
        datePublished: post.published + 'T08:00:00+07:00', dateModified: post.updated + 'T08:00:00+07:00',
        author: { '@type': 'Organization', name: SITE.legalName, url: SITE.domain + '/' },
        publisher: org, mainEntityOfPage: SITE.domain + canonical, inLanguage: 'id-ID',
      },
      breadcrumb([['Beranda', '/'], ['Blog', '/blog/'], [post.h1, canonical]]),
      ...(post.faq ? [faqSchema(post.faq)] : []),
    ];
    const out = path.join(DIST, 'blog', post.slug, 'index.html');
    await fs.mkdir(path.dirname(out), { recursive: true });
    await fs.writeFile(out, blogDocument({ canonical, title: post.title, description: post.description, ogImage: cover.url, jsonLd, body, fontHead }));
    const thumb = await blogImage(post.image, post.imageAlt, { sizes: '(max-width: 640px) 100vw, 220px' });
    cards.push({ post, canonical, thumb });
  }
  cards.sort((a, b) => b.post.published.localeCompare(a.post.published));
  const list = cards.map(({ post, canonical, thumb }) =>
    `<a class="post" href="${canonical}">${thumb.img}<div><h2>${esc(post.h1)}</h2><p>${esc(post.description)}</p><p class="meta">${fmtTanggal(post.published)}</p></div></a>`).join('\n');
  const indexBody = `<p class="crumb"><a href="/">Beranda</a> › Blog</p>
<h1>Blog &amp; Panduan Map Plastik</h1>
<p class="lead">Catatan dari tim pabrik Agatha Felix di Bekasi Timur: cara memilih map plastik dan contoh sampul raport yang sudah kami buat untuk sekolah.</p>
<div class="posts">
${list}
</div>
<div class="ask-inline"><p>Punya pertanyaan soal map plastik, sampul raport, atau map custom logo? Tanya langsung ke pabrik.</p>${waButton('Halo Agatha Felix, saya dari blog. Saya mau bertanya soal map / rapor.', 'Tanya di WhatsApp', 'artikel')}</div>`;
  await fs.writeFile(path.join(DIST, 'blog', 'index.html'), blogDocument({
    canonical: '/blog/', title: 'Blog & Panduan Map Plastik | Agatha Felix',
    description: 'Cara memilih map plastik dan contoh sampul raport SD, SMP, SMA dari pabrik Agatha Felix di Bekasi Timur, dengan foto hasil produksi asli.',
    ogImage: cards[0].thumb.url, fontHead, body: indexBody,
    jsonLd: [
      { '@context': 'https://schema.org', ...organizationSchema() },
      {
        '@context': 'https://schema.org', '@type': 'Blog', name: 'Blog Agatha Felix', url: SITE.domain + '/blog/',
        publisher: org, inLanguage: 'id-ID',
        blogPost: cards.map(({ post, canonical }) => ({ '@type': 'BlogPosting', headline: post.h1, url: SITE.domain + canonical, datePublished: post.published + 'T08:00:00+07:00' })),
      },
      breadcrumb([['Beranda', '/'], ['Blog', '/blog/']]),
    ],
  }));
  // [canonical, lastmod] for the sitemap.
  return [
    ['/blog/', cards.map((c) => c.post.updated).sort().pop()],
    ...cards.map(({ post, canonical }) => [canonical, post.updated]),
  ];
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
    let out = html.replace('<!-- AF_GOOGLE_TAG -->', GTAG_HEAD).replace('<!-- AF_FONTS -->', fontHead);
    if (name === 'raporsekolah/index.html') {
      const links = navLinks('/raporsekolah/');
      for (const [marker, value] of [['/* AF_NAV_CSS */', NAV_CSS], ['<!-- AF_NAV_BAR -->', navBar(links)], ['<!-- AF_NAV_MENU -->', navMenu(links) + NAV_SCRIPT]]) {
        if (!out.includes(marker)) throw new Error(`${name} lost its ${marker} marker`);
        out = out.replace(marker, () => value);
      }
    }
    await fs.writeFile(file, out);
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
  let standarWindow = null;
  for (const page of PAGES) {
    const key = page.canonical === '/' ? 'index' : page.canonical.replace(/\//g, '');
    const glue = await transpileSource(page.glue);
    await fs.writeFile(path.join(DIST, 'js', `page-${key}.js`), glue);
    const rendered = prerender({ bundle, sections: page.sections.map((name) => sections[name]), glue, media: mediaManifest, ide: SITE.ideGilaUrl });
    if (page.canonical === '/produk-standar/') standarWindow = rendered.window;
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

  // 5c. Blog articles and their index.
  const blogUrls = await buildBlog({ standarWindow, fontHead });
  const landingUrls = await buildLandings({ standarWindow, fontHead });

  // 6. SEO + host files
  // Content-Signal (contentsignals.org) tells crawlers how the content may be
  // used: search results, AI answers that cite us (ai-input), and model
  // training (ai-train). All yes (owner, 2026-12-01): the goal is that search
  // engines and AI assistants know and recommend Agatha Felix.
  await fs.writeFile(path.join(DIST, 'robots.txt'),
    `User-agent: *\nContent-Signal: search=yes,ai-input=yes,ai-train=yes\nAllow: /\n\nSitemap: ${SITE.domain}/sitemap.xml\n`);

  await fs.writeFile(path.join(DIST, 'llms.txt'), llmsTxt(standarWindow));

  // Each URL with the files its content comes from, for <lastmod>.
  const sitemapPages = [
    ...PAGES.map((p) => [p.canonical, p.sections.map((name) => path.join(KIT, `${name}.jsx`))]),
    ...STATIC_PAGES.filter((p) => p.inSitemap).map((p) => [p.canonical, [path.join(SRC, 'static', p.canonical.replace(/^\/|\/$/g, ''))]]),
  ];
  const entry = (canonical, lastmod) => `  <url>\n    <loc>${SITE.domain}${canonical}</loc>\n${lastmod ? `    <lastmod>${lastmod}</lastmod>\n` : ''}  </url>`;
  // Blog URLs carry the article's own "updated" date, not the build's.
  const urls = [
    ...sitemapPages.map(([canonical, sources]) => entry(canonical, lastModified(sources))),
    ...blogUrls.map(([canonical, lastmod]) => entry(canonical, lastmod)),
    ...landingUrls.map(([canonical, lastmod]) => entry(canonical, lastmod)),
  ].join('\n');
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
