// Website v2 — Produk Standar: compact catalogue with audience filter and a
// product detail sheet (bottom sheet on phones, centred dialog on desktop).
const DS2p = window.AgathaFelixDesignSystem_3557c1;

const wrapPS = (extra = {}) => ({
  maxWidth: 'var(--container-max)', margin: '0 auto', position: 'relative', zIndex: 1,
  padding: '72px var(--container-pad)', ...extra,
});

// Photos: the product cards (overview + detail per type) and the per-colour
// Shopee shots live pre-sized as WebP in assets/katalog. Older photos in
// assets/products stay "*.png" so the build can swap in their WebP copies.
const K = '../../assets/katalog/';
const P = '../../assets/products/';

// Swatch colours, sampled from the product photos.
const WARNA = {
  'abu-abu': ['Abu-abu', '#8E9297'], biru: ['Biru', '#1F5FD1'], 'biru-tosca': ['Biru Tosca', '#22B0DE'],
  hijau: ['Hijau', '#1E8F52'], 'hijau-1': ['Hijau 1', '#37A55F'], 'hijau-2': ['Hijau 2', '#23804D'],
  'hijau-stabilo': ['Hijau Stabilo', '#8CD41E'], 'hijau-tua': ['Hijau Tua', '#2F4A3B'],
  'hijau-tosca': ['Hijau Tosca', '#5FD3C0'], 'hijau-toska': ['Hijau Tosca', '#5FD3C0'],
  hitam: ['Hitam', '#2B2A28'], kuning: ['Kuning', '#F2C318'], merah: ['Merah', '#D9262C'],
  'merah-maroon': ['Merah Maroon', '#7A2432'], orange: ['Orange', '#F26A1B'], pink: ['Pink', '#EC4F9A'],
  'putih-susu': ['Putih Susu', '#F1EEE6'], transparan: ['Transparan', null], bening: ['Bening', null],
  ungu: ['Ungu', '#7040B0'],
};
const warna = (slug, keys) => keys.split(' ').map((key) => ({
  key, name: WARNA[key][0], hex: WARNA[key][1], img: K + slug + '-warna-' + key + '.webp',
}));
// A product type with its overview + detail cards.
const tipe = (slug, label, title, specs, more = {}) => ({
  slug, label, title, specs, colours: [], extras: [],
  thumb: K + slug + '-540.webp', card: K + slug + '.webp', detail: K + slug + '-detail.webp', ...more,
});
const PP = [['Bahan', 'Polypropylene'], ['Anti air', 'Waterproof']];

const KATALOG = [
  {
    slug: 'clear-holder', page: '/clear-holder/', name: 'Clear Holder', alias: ['Clear holder F4', 'Clear holder A4', 'Display book'], color: 'orange', aud: ['kantor', 'sekolah'], badge: 'Populer',
    desc: 'Buku display berisi kantong plastik bening, ukuran A4, F4 (Folio), A3, dan A5. Dokumen gampang dibolak-balik.',
    variants: [
      tipe('clear-holder-folio', 'Folio', 'Tipe Folio', [['Ukuran', '24 × 35 × 3,2 cm'], ...PP, ['Cetak logo', 'Bisa custom logo']], {
        colours: warna('clear-holder-folio', 'abu-abu biru biru-tosca hijau hijau-stabilo hitam kuning merah pink'),
        extras: [[K + 'clear-holder-folio-foto-1.webp', 'Clear Holder Folio berisi laporan'], [P + 'clear-holder.png', 'Tumpukan Clear Holder berbagai warna']],
      }),
      tipe('clear-holder-a4', 'A4', 'Tipe A4', [['Ukuran', '21 × 29,7 × 3,2 cm'], ['Pilihan isi', '20 · 40 · 60 lembar'], ...PP]),
      tipe('clear-holder-a3', 'A3', 'Tipe A3', [['Ukuran', '31 × 44 × 3 cm'], ['Pilihan isi', '20 · 40 · 60 lembar'], ...PP], {
        colours: warna('clear-holder-a3', 'abu-abu biru biru-tosca hijau hijau-stabilo hitam kuning merah pink ungu'),
      }),
      // Sold as A5: the cover is B5 size, the plastic sleeves slightly smaller.
      tipe('clear-holder-a5', 'A5', 'Tipe A5', [['Ukuran', '25 × 17,6 × 2 cm'], ['Pilihan isi', '20 · 40 · 60 lembar'], ...PP, ['Cetak logo', 'Bisa custom logo']], {
        colours: warna('clear-holder-a5', 'abu-abu biru biru-tosca hijau hijau-stabilo hitam kuning merah pink ungu'),
      }),
    ],
  },
  {
    slug: 'business-file', page: '/business-file/', name: 'Business File', alias: ['Map business file', 'Snelhecter plastik', 'Map snelhecter plastik'], color: 'blue', aud: ['sekolah', 'kantor'], badge: 'Favorit',
    desc: 'Map business file (snelhecter plastik) dengan kantong depan dan label di punggung. Anti air, bisa dicetak logo.',
    variants: [
      tipe('business-file-a4', 'A4', 'Tipe A4', [['Ukuran', '21 × 29,7 cm'], ['Tebal', '0,18 mm'], ...PP, ['Cetak logo', 'Bisa custom logo']]),
      tipe('business-file-folio', 'Folio', 'Tipe Folio', [['Ukuran', '23 × 35 cm'], ['Tebal', '0,18 mm'], ...PP, ['Cetak logo', 'Bisa custom logo']], {
        colours: warna('business-file-folio', 'abu-abu biru hijau hitam kuning merah orange pink putih-susu transparan ungu'),
        extras: [[K + 'business-file-foto-1.webp', 'Business File berbagai warna di meja belajar'], [P + 'clear-holder-spread.png', 'Deretan Business File berbagai warna']],
      }),
    ],
  },
  {
    slug: 'map-kancing', page: '/map-kancing/', name: 'Map Kancing', alias: ['Map plastik kancing', 'Map kancing plastik', 'Map amplop kancing'], color: 'green', aud: ['sekolah', 'kantor'], badge: null,
    desc: 'Map plastik kancing model amplop, tutupnya kancing jepret. Bahan PP, anti air, muat kertas F4 dan A4.',
    variants: [
      tipe('map-kancing-tipis', 'Tipis', 'Tipe Folio Tipis', [['Ukuran', '25 × 36,3 cm'], ['Tebal', '0,12 mm · ringan'], ...PP, ['Muat', 'Kertas F4 & A4']], {
        colours: warna('map-kancing-tipis', 'bening biru hijau-tosca kuning pink'),
      }),
      tipe('map-kancing-tebal', 'Tebal', 'Tipe Folio Tebal', [['Ukuran', '25 × 36,3 cm'], ['Tebal', '0,18 mm'], ...PP, ['Penutup', 'Kancing jepret']], {
        colours: warna('map-kancing-tebal', 'biru hijau-tosca kuning pink transparan'),
        extras: [[P + 'business-file.png', 'Tumpukan Map Kancing berbagai warna']],
      }),
    ],
  },
  {
    slug: 'zipper-bag', page: '/zipper-bag/', name: 'Zipper Bag', alias: ['Map resleting', 'Map zipper', 'Tas dokumen resleting'], color: 'purple', aud: ['sekolah', 'kantor'], badge: null,
    desc: 'Map resleting (map zipper) bahan PP anti air. Pilih model polos, setengah jaring, bertali, atau dengan name card.',
    variants: [
      tipe('zipper-bag-setengah-jaring', 'Jaring ½', 'Tipe Jaring ½', [['Ukuran', 'F4 · 39,4 × 27 × 3 cm'], ...PP, ['Model', 'Setengah jaring, isi terlihat'], ['Muat', 'Kertas F4 & alat tulis']], {
        colours: warna('zipper-bag-setengah-jaring', 'biru hijau hitam kuning merah orange pink ungu'),
      }),
      tipe('zipper-bag-tali-f4', 'Tali · F4', 'Tipe Jaring ½ + Tali 2 (F4)', [['Ukuran', '24 × 34,5 cm'], ['Tebal', '0,18 mm'], ...PP, ['Muat', 'Kertas F4 & buku tulis']], {
        colours: warna('zipper-bag-tali-f4', 'biru hijau-1 hijau-2 hitam kuning merah-maroon orange pink ungu'),
      }),
      tipe('zipper-bag-tali-a5', 'Tali · A5', 'Tipe Jaring ½ + Tali 2 (A5)', [['Ukuran', '21 × 14,8 cm'], ['Tebal', '0,18 mm'], ...PP, ['Pas untuk', 'Alat tulis & buku kecil']]),
      tipe('zipper-bag-namecard', 'Name Card', 'Tipe Kancing + Name Card', [['Ukuran', 'Folio · 28 × 39,3 cm'], ['Lebar', '5 cm'], ...PP, ['Penutup', 'Kancing jepret & name card'], ['Muat', 'Kertas F4 & buku tulis']], {
        colours: warna('zipper-bag-namecard', 'biru hijau hijau-stabilo hitam merah orange pink ungu'),
      }),
      tipe('zipper-bag-polos', 'Polos', 'Tipe Biasa / Polos', [['Ukuran', 'Folio · 27 × 39,2 × 3 cm'], ...PP, ['Muat', 'Kertas F4 & alat tulis']], {
        colours: warna('zipper-bag-polos', 'biru hijau hitam kuning merah orange pink ungu'),
      }),
    ],
  },
  {
    slug: 'carry-file', name: 'Carry File', color: 'blue', aud: ['kantor', 'sekolah'], badge: 'Best Seller',
    desc: 'Tas dokumen bahan PP yang kokoh. Dokumen aman dibawa ke mana-mana.',
    variants: [
      tipe('carry-file-capslock', 'Caps Lock', 'Tipe Caps Lock & Handle Bag', [['Ukuran', '26 × 36,5 cm'], ['Lebar', '4 cm'], ...PP, ['Pengunci', 'Caps lock + handle']], {
        colours: warna('carry-file-capslock', 'biru hijau kuning merah transparan'),
        extras: [[P + 'carry-file-capslock.png', 'Carry File Caps Lock biru'], [P + 'carry-file-capslock-open.png', 'Carry File Caps Lock dalam keadaan terbuka']],
      }),
      tipe('carry-file-kancing', 'Kancing', 'Tipe Kancing', [['Ukuran', '26 × 36,5 cm'], ['Tebal', '0,18 mm'], ...PP, ['Penutup', 'Kancing jepret'], ['Muat', 'Kertas F4 & A4']]),
    ],
  },
  {
    slug: 'dokumen-keeper', name: 'Dokumen Keeper Executive', color: 'purple', aud: ['premium', 'kantor'], badge: 'Premium',
    desc: 'Map premium berbahan kulit sintetis dengan resleting. Untuk sertifikat, akta, dan dokumen penting.',
    variants: [
      tipe('dokumen-keeper', 'Folio', 'Ukuran Folio', [['Ukuran', '23 × 35 cm'], ['Bahan', 'Kulit sintetis'], ['Anti air', 'Waterproof'], ['Pilihan isi', '20 · 40 · 60 lembar']], {
        colours: warna('dokumen-keeper', 'biru hijau-tua hitam merah'),
        extras: [
          [K + 'dokumen-keeper-foto-1.webp', 'Dokumen Keeper berisi foto di meja kerja'],
          [K + 'dokumen-keeper-foto-2.webp', 'Dokumen Keeper hitam, biru, dan merah'],
          [P + 'map-executive.png', 'Dokumen Keeper biru dan merah dengan foil emas'],
          [P + 'map-executive-detail.png', 'Dokumen Keeper hitam dan hijau tua'],
        ],
      }),
    ],
  },
  {
    slug: 'file-case', name: 'File Case', color: 'blue', aud: ['kantor', 'sekolah'], badge: null,
    desc: 'Koper dokumen plastik PP tebal dengan handle jinjing dan klip samping yang rapat.',
    variants: [
      tipe('file-case', 'Folio', 'Tipe Executive', [['Ukuran', '23 × 35 cm'], ['Bahan', 'Plastik PP tebal'], ['Anti air', 'Waterproof'], ['Muat', 'Kertas A4 & F4'], ['Penutup', 'Klip samping rapat'], ['Pegangan', 'Handle jinjing']], {
        colours: warna('file-case', 'bening biru pink'),
      }),
    ],
  },
  {
    slug: 'clear-sleeves', page: '/map-l/', name: 'Clear Sleeves (Map L)', alias: ['Map L', 'Map bening', 'Map plastik bening'], color: 'green', aud: ['sekolah', 'kantor'], badge: null,
    desc: 'Map plastik bening berbentuk L, ringan dan gampang dipakai. Warna-warni untuk mengelompokkan tugas dan dokumen.',
    variants: [
      tipe('clear-sleeves-a4', 'A4', 'Tipe A4', [['Ukuran', '21 × 29,7 cm'], ['Bahan', 'Polypropylene (PP)'], ['Anti air', 'Waterproof'], ['Pas untuk', 'Kertas A4, sertifikat, lampiran rapor']], {
        extras: [[P + 'map-l.png', 'Map L transparan warna-warni']],
      }),
      tipe('clear-sleeves-folio', 'Folio', 'Tipe Folio', [['Ukuran', '23 × 34,3 cm'], ['Bahan', 'Polypropylene (PP)'], ['Muat', 'Kertas F4 & A4']]),
    ],
  },
  {
    slug: 'map-tali', name: 'Map Tali', color: 'yellow', aud: ['kantor', 'sekolah'], badge: null,
    desc: 'Map amplop dengan tutup tali lilit dan bukaan atas. Aman untuk dokumen penting.',
    variants: [
      tipe('map-tali', 'Folio', 'Tipe Folio', [['Ukuran', '26 × 36,4 cm'], ['Tebal', '0,18 mm'], ...PP, ['Penutup', 'Tali lilit, bukaan atas']], {
        colours: warna('map-tali', 'bening biru hijau-toska kuning merah'),
      }),
    ],
  },
  {
    slug: 'expanding-file', name: 'Expanding File', color: 'green', aud: ['kantor', 'sekolah'], badge: null,
    desc: 'Map akordion bersekat banyak dengan tali elastis, tebal dan awet. Arsip rapi per kategori.',
    variants: [{
      slug: 'expanding-file', label: '', title: '', specs: [], colours: [], thumb: P + 'expanding-file.png',
      extras: [[P + 'expanding-file.png', 'Expanding File akordion dengan tali elastis'], [P + 'expanding-file-thickness.png', 'Pilihan ketebalan Expanding File']],
    }],
  },
];

// Every type slug, and every product slug (its first type), is a deep link.
function findSlug(slug) {
  for (const fam of KATALOG) {
    if (fam.slug === slug) return { fam, vi: 0 };
    const vi = fam.variants.findIndex((v) => v.slug === slug);
    if (vi >= 0) return { fam, vi };
  }
  return null;
}
// The type or product an address hash names, or null. A malformed escape such
// as #% cannot be decoded: it opens nothing, the page still renders.
function slugFromHash(hash) {
  let slug;
  try { slug = decodeURIComponent(hash.slice(1)); } catch (_) { return null; }
  return findSlug(slug) ? slug : null;
}
// Card photos first, then the chosen colour, then real-life shots.
function gallery(fam, v, colour) {
  const title = fam.name + (v.title ? ' ' + v.title : '');
  return [
    ...(v.card ? [[v.card, title + ': ringkasan produk'], [v.detail, title + ': ukuran dan spesifikasi']] : []),
    ...(colour ? [[colour.img, title + ' warna ' + colour.name]] : []),
    ...v.extras,
  ];
}

// Starting prices from HargaStandar.jsx, one per catalogue type; a type without
// one stays "tanya harga". The page shows only these, never a full list (owner,
// 2026-11-24): enough for search results and the "harga pabrik" title; the
// rest is quoted on WhatsApp. HargaStandar.jsx holds nothing more, since it
// ships to every visitor and the repository is public.
const rupiah = (n) => 'Rp' + n.toLocaleString('id-ID');
function hargaMulai(slug) {
  const m = window.HARGA_STANDAR.mulai[slug];
  return m ? { harga: m[0], satuan: m[1] } : null;
}
const termurah = (rows) => (rows.length ? rows.reduce((a, b) => (b.harga < a.harga ? b : a)) : null);
// Lowest price across a product's types, for the card.
function mulaiDari(fam) {
  return termurah(fam.variants.map((v) => hargaMulai(v.slug)).filter(Boolean));
}

const FILTERS = [
  ['semua', 'Semua', 'folder'],
  ['sekolah', 'Buat Sekolah', 'backpack'],
  ['kantor', 'Buat Kantor', 'briefcase'],
  ['premium', 'Premium', 'sparkle'],
];

const AUD_LABEL = { sekolah: ['Sekolah', 'purple'], kantor: ['Kantor', 'blue'], premium: ['Premium', 'yellow'] };

// Class-based layer for this page: inline styles cannot express hover-only
// effects, sticky filters or the sheet's phone/desktop switch.
const PS_CSS_ID = 'af-produk-standar';
(function injectPsCss() {
  if (typeof document === 'undefined' || document.getElementById(PS_CSS_ID)) return;
  const tag = document.createElement('style');
  tag.id = PS_CSS_ID;
  tag.textContent = `
  .af-ps-guide { display:flex; gap:8px 22px; flex-wrap:wrap; justify-content:center; font-weight:700; font-size: .88rem; margin-bottom:10px }
  .af-ps-guide a, .af-ps-prices a { color:var(--af-green-deep); text-decoration:underline; text-underline-offset:3px }
  .af-ps-guide a { padding-block:10px }
  section.af-ps-prices[id] { scroll-margin-top:94px; max-width:920px; margin:42px auto 0 }
  .af-ps-prices h2 { font:800 clamp(1.5rem,3vw,2rem)/1.2 var(--font-display); margin-bottom:14px }
  .af-ps-prices table { width:100%; text-align:left; border-collapse:separate; border-spacing:0; border:2px solid var(--af-ink); border-radius:16px; overflow:hidden; background:white; font-size:.9rem; line-height:1.5 }
  .af-ps-prices :is(th,td) { padding:12px 16px; vertical-align:top }
  .af-ps-prices thead { background:var(--af-green-deep); color:white }
  .af-ps-prices tbody tr+tr>* { border-top:1px solid var(--af-green-soft) }
  .af-ps-prices td:last-child { font-weight:700; font-variant-numeric:tabular-nums }
  @media(max-width:600px){
    .af-ps-prices :is(th,td) { padding:10px 6px; overflow-wrap:anywhere }
    .af-ps-prices table { font-size:.78rem; table-layout:fixed }
    .af-ps-prices th:first-child { width:32% }
    .af-ps-prices thead th:last-child { width:36% }
  }
  @media (max-width:360px) {
    .af-ps-prices table { font-size:.75rem }
    .af-ps-prices :is(th,td):nth-child(2) { padding-inline:2px }
    .af-ps-prices thead th:last-child { width:39% }
  }
  .af-ps-filters { position: sticky; top: 74px; z-index: 20; display: flex; gap: 8px; overflow-x: auto;
    scrollbar-width: none; padding: 12px var(--container-pad); margin: 0 calc(-1 * var(--container-pad)) 18px;
    background: var(--af-paper); border-bottom: 2px solid transparent; }
  .af-ps-filters::-webkit-scrollbar { display: none; }
  .af-ps-filters button { flex-shrink: 0; min-height: 44px; }
  .af-ps-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; }
  .af-ps-card { position: relative; display: flex; flex-direction: column; overflow: hidden; background: #fff;
    border: 2px solid var(--af-ink); border-radius: var(--radius-lg); box-shadow: 0 5px 0 var(--af-ink);
    color: inherit; text-decoration: none; transition: transform 220ms var(--ease-pop); }
  .af-ps-card:focus-visible { outline: 3px solid var(--af-blue); outline-offset: 3px; }
  @media (hover: hover) { .af-ps-card:hover { transform: translateY(-5px) rotate(-.6deg); } }
  .af-ps-card:active { transform: translateY(2px); box-shadow: 0 3px 0 var(--af-ink); }
  .af-ps-img { aspect-ratio: 1 / 1; background: #f4ede1; border-bottom: 2px solid var(--af-ink); position: relative; }
  .af-ps-img img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
  .af-ps-types { font-size: .72rem; font-weight: 700; color: var(--text-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .af-ps-more { display: inline-flex; align-items: center; gap: 4px; font-family: var(--font-display);
    font-weight: 800; font-size: .8rem; color: var(--af-ink); margin-top: 2px; }
  .af-ps-price { font-size: .78rem; font-weight: 700; color: var(--af-green-deep); }

  /* The detail sheet's one starting price. */
  .af-ps-mulai { margin: 0; font-size: .95rem; color: var(--text-body); }
  .af-ps-mulai strong { font-family: var(--font-display); font-weight: 800; font-size: 1.35rem; color: var(--af-green-deep); }
  .af-ps-note { margin: 6px 0 0; font-size: .74rem; color: var(--text-muted); }

  @media (max-width: 900px) { .af-ps-grid { grid-template-columns: repeat(3, 1fr); } }
  @media (max-width: 680px) {
    .af-ps-wrap { padding-left: 16px !important; padding-right: 16px !important; }
    .af-ps-hero { padding-top: 36px !important; padding-bottom: 12px !important; gap: 12px !important; }
    .af-ps-list { padding-top: 4px !important; }
    .af-ps-hero h1 { font-size: 2rem !important; }
    .af-ps-hero p { font-size: 1rem !important; }
    .af-ps-filters { padding: 10px 16px; margin: 0 -16px 14px; }
    .af-ps-grid { grid-template-columns: 1fr 1fr; gap: 12px; }
    .af-ps-card { border-radius: var(--radius-md); box-shadow: 0 4px 0 var(--af-ink); }
    .af-ps-body { padding: 10px 11px 12px !important; gap: 4px !important; }
    .af-ps-body h3 { font-size: .95rem !important; }
    .af-ps-desc, .af-ps-price { display: none !important; }
    .af-ps-badge { top: 6px !important; right: 6px !important; font-size: 9px !important; padding: 1px 7px !important; }
    /* The row scrolls sideways; a fade on the right edge says there is more. */
    .af-ps-filters::after { content: ''; position: sticky; right: -16px; flex: 0 0 40px; margin-left: -40px;
      background: linear-gradient(to right, rgba(255, 248, 238, 0), var(--af-paper) 70%); pointer-events: none; }
  }
  /* Large phones / small tablets: two columns made each card ~345px tall. */
  @media (min-width: 460px) and (max-width: 680px) { .af-ps-grid { grid-template-columns: repeat(3, 1fr); } }
  /* Wider screens: filters and the count line sit centred under the heading. */
  @media (min-width: 681px) {
    .af-ps-filters { justify-content: center; }
    .af-ps-count { text-align: center; }
  }
  /* Landscape phones: header + sticky filters would cover a third of the screen. */
  @media (max-height: 520px) { .af-ps-filters { position: static; } }

  /* Dana BOS section: twin of the .bos block on /raporsekolah/. */
  .af-bos { background: var(--af-purple-tint); overflow-x: hidden; overflow-x: clip; }
  .af-bos-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.08fr);
    grid-template-areas: "head stores" "how stores"; grid-template-rows: auto 1fr; column-gap: 56px; align-items: start; }
  .af-bos-head { grid-area: head; } .af-bos-how { grid-area: how; } .af-bos-stores { grid-area: stores; }
  .af-bos h2 { font-size: var(--text-xl); text-wrap: balance; }
  .af-bos-lead { margin: 14px 0 0; max-width: 34em; }
  .af-bos-lead b, .af-bos-steps b { color: var(--af-ink); }
  .af-bos-how h3 { margin-top: 34px; font-size: 1.15rem; }
  .af-bos-steps { list-style: none; margin: 18px 0 26px; padding: 0; display: grid; gap: 18px; counter-reset: bos; }
  .af-bos-steps li { position: relative; padding-left: 46px; max-width: 33em; counter-increment: bos; line-height: 1.6; }
  .af-bos-steps li::before { content: counter(bos); position: absolute; left: 0; top: -2px; width: 30px; height: 30px;
    display: grid; place-items: center; border-radius: 999px; background: var(--af-purple); border: 2px solid var(--af-ink);
    color: #fff; font-family: var(--font-display); font-weight: 800; font-size: 15px; line-height: 1; }
  .af-bos-steps li:not(:last-child)::after { content: ''; position: absolute; left: 15px; top: 32px; bottom: -16px; border-left: 2px dashed #C6B5E6; }
  .af-bos-stores { position: relative; display: grid; gap: 22px; padding-top: 18px; }
  .af-slip { background: #fff; border: 2px solid var(--af-ink); border-radius: 20px; box-shadow: 0 3px 0 rgba(43,42,40,.16); padding: 22px 24px; }
  .af-slip-head { display: flex; gap: 14px; align-items: flex-start; }
  .af-slip-first .af-slip-head { padding-right: 170px; }
  .af-slip-ic { flex: none; width: 46px; height: 46px; display: grid; place-items: center; border-radius: 999px; }
  .af-slip svg { width: 23px; height: 23px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
  .af-slip .af-btn svg { width: 19px; height: 19px; stroke-width: 2.2; }
  .af-slip h3 { font-size: 1.3rem; }
  .af-slip-head p { margin: 4px 0 0; font-size: .9rem; line-height: 1.5; }
  .af-slip-data { display: grid; grid-template-columns: auto 1fr; gap: 7px 18px; margin: 18px 0 0; padding-top: 15px;
    border-top: 1.5px dashed var(--af-line); font-size: .9rem; line-height: 1.5; }
  .af-slip-data dt { color: var(--text-muted); font-weight: 600; }
  .af-slip-data dd { margin: 0; color: var(--af-ink); font-weight: 700; }
  .af-bos .af-btn:focus-visible { outline: 3px solid var(--af-purple); outline-offset: 3px; }
  .af-cap { position: absolute; z-index: 2; top: -10px; right: -14px; display: grid; justify-items: center; gap: 3px;
    padding: 11px 16px 10px; color: var(--af-purple); border: 3px solid currentColor; border-radius: 12px;
    font-family: var(--font-display); font-weight: 800; line-height: 1; text-align: center; text-transform: uppercase;
    transform: rotate(-9deg); opacity: .88; mix-blend-mode: multiply; pointer-events: none; user-select: none;
    -webkit-mask-image: var(--af-ink-speckle); mask-image: var(--af-ink-speckle);
    --af-ink-speckle: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='140' height='140'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' seed='7'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -3.2 2.55'/></filter><rect width='140' height='140' filter='url(%23n)'/></svg>"); }
  .af-cap::before { content: ''; position: absolute; inset: 4px; border: 1.5px solid currentColor; border-radius: 8px; }
  .af-cap span { font-size: 11.5px; letter-spacing: .16em; }
  .af-cap b { font-size: 31px; letter-spacing: .03em; font-weight: 800; }
  .af-cap i { font-style: normal; font-size: 12px; letter-spacing: .06em; text-transform: none; }
  .af-cap.af-cap-wait { opacity: 0; transform: rotate(-3deg) scale(1.3); }
  .af-cap.af-cap-in { animation: afCapIn .46s cubic-bezier(.3,.7,.2,1) both; }
  @keyframes afCapIn { 0% { opacity: 0; transform: rotate(-3deg) scale(1.3); } 55% { opacity: .94; transform: rotate(-10deg) scale(.95); } 100% { opacity: .88; transform: rotate(-9deg) scale(1); } }
  @media (max-width: 960px) {
    .af-bos-grid { grid-template-columns: 1fr; grid-template-areas: "head" "stores" "how"; }
    .af-bos-stores { margin-top: 26px; max-width: 600px; }
  }
  @media (max-width: 520px) {
    .af-slip { padding: 18px 16px; }
    .af-slip-first .af-slip-head { padding-right: 40px; }
    .af-slip h3 { font-size: 1.2rem; }
    .af-slip-ic { width: 40px; height: 40px; } .af-slip-ic svg { width: 20px; height: 20px; }
    .af-slip-data { grid-template-columns: 1fr; gap: 1px; font-size: .875rem; }
    .af-slip-data dd + dt { margin-top: 8px; }
    .af-bos-stores { margin-top: 54px; }
    .af-cap { top: -38px; right: -2px; padding: 9px 12px 8px; }
    .af-cap b { font-size: 20px; } .af-cap span { font-size: 9px; } .af-cap i { font-size: 9.5px; }
    .af-bos-steps li { padding-left: 42px; }
  }

  @media (prefers-reduced-motion: reduce) {
    .af-ps-card { animation: none !important; transition: none !important; }
    .af-cap { animation: none !important; }
  }`;
  document.head.appendChild(tag);
})();

function PriceComparison() {
  return (
    <section className="af-ps-prices" id="harga" aria-labelledby="harga-title">
      <h2 id="harga-title">Harga dan ukuran map plastik</h2>
      <table aria-labelledby="harga-title">
        <thead><tr><th scope="col">Produk</th><th scope="col">Pilihan tipe</th><th scope="col">Harga mulai</th></tr></thead>
        <tbody>{KATALOG.map((fam) => {
          const from = mulaiDari(fam);
          const types = fam.variants.map((v) => v.label).filter(Boolean).join(', ');
          return <tr key={fam.slug}>
            <th scope="row"><a href={fam.page || '#' + fam.slug}>{fam.name}</a></th>
            <td>{types || 'Tanya ukuran'}</td>
            <td>{from ? 'Mulai ' + rupiah(from.harga) + '/' + from.satuan : 'Tanya harga'}</td>
          </tr>;
        })}</tbody>
      </table>
      <p style={{ marginTop: 12 }}>Satu lusin berisi 12 pcs. Pilih nama produk untuk melihat detail, atau tanya harga grosir map plastik lewat WhatsApp.</p>
    </section>
  );
}

function KatalogCard({ fam, eager, priority, onOpen }) {
  const first = fam.variants[0];
  const types = fam.variants.map((v) => v.label).filter(Boolean);
  const mulai = mulaiDari(fam);
  return (
    <a
      href={fam.page || '#' + fam.slug}
      className="af-ps-card"
      aria-haspopup="dialog"
      onClick={(e) => {
        if (e.ctrlKey || e.metaKey || e.shiftKey) return;
        e.preventDefault();
        onOpen();
      }}
    >
      <div className="af-ps-img">
        <img
          src={first.thumb}
          srcSet={first.card ? `${first.thumb} 540w, ${first.card} 1080w` : window.afSrcSet(first.thumb)}
          sizes="(max-width: 680px) 50vw, (max-width: 900px) 33vw, 280px"
          alt={fam.name} loading={eager ? 'eager' : 'lazy'} decoding="async"
          fetchpriority={priority ? 'high' : undefined}
        />
        {fam.badge ? (
          <span className="af-ps-badge" style={{ position: 'absolute', top: 8, right: 8, background: 'var(--af-yellow)', border: '2px solid var(--af-ink)', borderRadius: 999, fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 10, padding: '2px 9px', color: 'var(--af-ink)' }}>{fam.badge}</span>
        ) : null}
      </div>
      <div className="af-ps-body" style={{ padding: '14px 16px 16px', flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
        <h3 style={{ fontSize: '1.1rem' }}>{fam.name}</h3>
        {types.length > 1 ? <span className="af-ps-types">{types.length} tipe · {types.join(' · ')}</span> : null}
        <p className="af-ps-desc" style={{ margin: 0, fontSize: '0.8rem', lineHeight: 1.55, color: 'var(--text-body)', flex: 1 }}>{fam.desc}</p>
        {mulai ? <span className="af-ps-price">{'Mulai ' + rupiah(mulai.harga) + '/' + mulai.satuan}</span> : null}
        <span className="af-ps-more" style={{ marginTop: 'auto' }}>Lihat detail <span aria-hidden="true">→</span></span>
      </div>
    </a>
  );
}

function DetailSheet({ fam, vi, pos, total, onClose, onStep, onVariant }) {
  const { Badge, Button, FAQItem } = DS2p;
  const v = fam.variants[vi];
  const [colourIdx, setColourIdx] = React.useState(null);
  const [slide, setSlide] = React.useState(0);
  const colour = colourIdx === null ? v.colours[0] : v.colours[colourIdx];
  const imgs = gallery(fam, v, colour);
  const colourSlide = v.card ? 2 : 0;

  // A new type starts at its first photo with no colour chosen.
  React.useEffect(() => {
    setColourIdx(null);
    setSlide(0);
  }, [v.slug]);

  function pickColour(i) {
    setColourIdx(i);
    setSlide(colourSlide);
  }

  const chosen = colourIdx === null ? null : v.colours[colourIdx];
  const mulaiTipe = hargaMulai(v.slug);
  const waText = `Halo Agatha Felix! Saya mau ${mulaiTipe ? 'pesan' : 'tanya harga grosir'} *${fam.name}*${v.title ? ' (' + v.title + ')' : ''}.`
    + `\nWarna: ${chosen ? chosen.name : ''}\nJumlah: \nKota tujuan: `;
  const chip = (c) => ({ color: `var(--af-${c}-deep)`, background: `var(--af-${c}-tint)`, borderColor: `var(--af-${c}-soft)` });

  return (
    <window.AfSheet
      pos={pos} total={total} onClose={onClose} onStep={onStep} resetKey={fam.slug}
      footer={<>
        <Button color="wa" size="lg" data-wa="sheet-standar" href={window.waLink(waText)} target="_blank" rel="noopener noreferrer">
          <window.WaGlyph2 /> <span>{mulaiTipe ? 'Pesan' : 'Tanya Harga'}<span className="af-sheet-xs-hide"> via WhatsApp</span></span>
        </Button>
        <window.AfShareButton url={location.origin + location.pathname + '#' + v.slug} title={fam.name + ' — Agatha Felix'} />
      </>}
    >
      <div className="af-sheet-grid">
        <window.AfGallery imgs={imgs} slide={slide} onSlide={setSlide} />

        <div className="af-sheet-body">
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {fam.badge ? <Badge color="yellow">{fam.badge}</Badge> : null}
            <Badge color="green" dot>Siap Kirim</Badge>
          </div>
          <div>
            <h2 id="af-sheet-title" style={{ fontSize: 'clamp(1.6rem, 5vw, 2.1rem)' }}>{fam.name}</h2>
            {v.title ? <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, color: `var(--af-${fam.color}-deep)`, marginTop: 2 }}>{v.title}</div> : null}
            <p style={{ margin: '8px 0 0', fontSize: '.95rem', lineHeight: 1.7, color: 'var(--text-body)' }}>{fam.desc}</p>
            {fam.page && <a href={fam.page + '?tipe=' + v.slug} style={{ textDecoration: 'underline' }}>Bandingkan tipe {fam.name}</a>}
          </div>

          {fam.variants.length > 1 ? (
            <div>
              <h3 className="af-sheet-h">Pilih tipe</h3>
              <div className="af-sheet-variants" role="group" aria-label="Pilih tipe">
                {fam.variants.map((t, i) => (
                  <button key={t.slug} type="button" aria-pressed={i === vi} onClick={() => onVariant(i)}>{t.label}</button>
                ))}
              </div>
            </div>
          ) : null}

          {mulaiTipe ? (
            <div>
              <h3 className="af-sheet-h">Harga</h3>
              <p className="af-ps-mulai">Mulai <strong>{rupiah(mulaiTipe.harga)}</strong>/{mulaiTipe.satuan}</p>
              <p className="af-ps-note">Harga per jumlah, ukuran, dan warna kami kirim lewat WhatsApp. Harga dapat berubah sewaktu-waktu.</p>
            </div>
          ) : null}

          {v.colours.length ? (
            <div>
              <h3 className="af-sheet-h">
                {v.colours.length} pilihan warna
                {chosen ? <span style={{ color: 'var(--text-muted)', fontWeight: 700 }}> · {chosen.name}</span> : null}
              </h3>
              <div className="af-sheet-swatches" role="group" aria-label="Pilih warna">
                {v.colours.map((c, i) => (
                  <button
                    key={c.key} type="button" className="af-sheet-swatch" aria-pressed={i === colourIdx}
                    aria-label={c.name} title={c.name} onClick={() => pickColour(i)}
                    style={c.hex ? { background: c.hex } : undefined}
                  >
                    {i === colourIdx ? (
                      <svg viewBox="0 0 12 12" fill="none" stroke={window.afIsLight(c.hex) ? 'var(--af-ink)' : '#fff'} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2.5 6.2l2.3 2.3 4.7-5" /></svg>
                    ) : null}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {v.specs.length ? (
            <div>
              <h3 className="af-sheet-h">Spesifikasi</h3>
              <div className="af-sheet-specs">
                {v.specs.map(([k, val]) => (
                  <div key={k} className="af-sheet-spec">
                    <div style={{ fontSize: '.68rem', textTransform: 'uppercase', letterSpacing: 'var(--tracking-caps)', fontWeight: 700, color: 'var(--text-muted)' }}>{k}</div>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '.98rem', marginTop: 3 }}>{val}</div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          <div className="af-sheet-chips">
            <span className="af-sheet-chip" style={chip('orange')}>Langsung dari pabrik</span>
            <span className="af-sheet-chip" style={chip('green')}>Grosir &amp; satuan</span>
            <span className="af-sheet-chip" style={chip('blue')}>Pengiriman cepat</span>
          </div>

          <div>
            <h3 className="af-sheet-h">Cocok untuk</h3>
            <div className="af-sheet-chips">
              {fam.aud.map((a) => <Badge key={a} color={AUD_LABEL[a][1]}>{AUD_LABEL[a][0]}</Badge>)}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <h3 className="af-sheet-h" style={{ marginBottom: 0 }}>Pertanyaan umum</h3>
            <FAQItem question="Bisa beli satuan atau harus grosir?">Bisa dua-duanya. Sebutkan jumlah dan warna lewat WhatsApp, kami kirim harga terbarunya.</FAQItem>
            <FAQItem question="Bisa dicetak logo & nama sekolah?">Bisa. Untuk produk standar, cetak logo dan nama sekolah atau instansi mulai 50 pcs.</FAQItem>
            <FAQItem question="Kirim ke luar kota atau luar pulau?">Bisa, kami kirim ke seluruh Indonesia lewat ekspedisi. Ongkir dihitung transparan saat penawaran.</FAQItem>
          </div>

          <a href="produk-custom.html" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none', color: 'var(--af-ink)', background: 'var(--af-purple-tint)', border: '2px solid var(--af-ink)', borderRadius: 'var(--radius-md)', padding: '12px 14px' }}>
            <span style={{ flex: 1 }}>
              <strong style={{ fontFamily: 'var(--font-display)', display: 'block' }}>Mau versi ada logo-nya?</strong>
              <span style={{ fontSize: '.8rem', color: 'var(--text-body)' }}>Lihat produk custom &amp; rapor sekolah</span>
            </span>
            <span aria-hidden="true" style={{ fontWeight: 800, fontSize: '1.2rem' }}>→</span>
          </a>
        </div>
      </div>
    </window.AfSheet>
  );
}

// Dana BOS (16 Des 2026): the company's stores on the two procurement systems
// schools buy through, the same section as /raporsekolah/#dana-bos. Violet is
// the ink of an Indonesian office stamp; the stamp lands once on the first slip.
const BOS_SIPLAH = 'https://siplah.eurekabookhouse.co.id/mitra/1007443';
const BOS_INAPROC = 'https://katalog.inaproc.id/agatha-felix-wijaya';
const BOS_ICONS = {
  school: '<path d="M14 22v-4a2 2 0 1 0-4 0v4"/><path d="m18 10 3.4 1.7a1 1 0 0 1 .6.9V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-7.4a1 1 0 0 1 .6-.9L6 10"/><path d="M18 5v17"/><path d="m4 6 7.1-3.6a2 2 0 0 1 1.8 0L20 6"/><path d="M6 5v17"/><circle cx="12" cy="9" r="2"/>',
  gov: '<path d="M10 18v-7"/><path d="M11.1 2.2a2 2 0 0 1 1.8 0l7.9 3.9c.5.2.3.9-.2.9H3.5c-.5 0-.7-.7-.2-.9z"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="M3 22h18"/><path d="M6 18v-7"/>',
  out: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
};
function BosIcon({ name }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" dangerouslySetInnerHTML={{ __html: BOS_ICONS[name] }} />;
}

function DanaBosSection() {
  const { Button } = DS2p;
  const zone = React.useRef(null);
  // Without IntersectionObserver, or with reduced motion, the stamp just stays put.
  React.useEffect(() => {
    const el = zone.current;
    const cap = el && el.querySelector('.af-cap');
    if (!cap || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    cap.classList.add('af-cap-wait');
    const io = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      io.disconnect();
      cap.classList.remove('af-cap-wait');
      cap.classList.add('af-cap-in');
    }, { rootMargin: '0px 0px -35% 0px' }); // once the slips reach the upper two thirds, however tall they are
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const store = { width: '100%', boxSizing: 'border-box', justifyContent: 'center', marginTop: 20 };
  return (
    <section id="dana-bos" className="af-bos" aria-labelledby="af-bos-h">
      <window.Wave fill="var(--af-paper)" flip />
      <div className="af-ps-wrap af-bos-grid" style={wrapPS({ paddingTop: 36, paddingBottom: 76 })}>
        <div className="af-bos-head">
          <h2 id="af-bos-h">Belanja dengan Dana BOS? Pesan Lewat SIPLah atau INAPROC</h2>
          <p className="af-bos-lead">
            Kami terdaftar sebagai penyedia atas nama <b>PT Agatha Felix Wijaya</b> di SIPLah Eureka dan Katalog Elektronik INAPROC.
            Sekolah bisa memesan dan membayar lewat sistem pengadaan resmi, langsung dari pabrik kami.
          </p>
        </div>
        <div className="af-bos-stores" ref={zone}>
          <div className="af-cap" aria-hidden="true"><span>Penyedia</span><b>Terdaftar</b><i>SIPLah &amp; INAPROC</i></div>
          <article className="af-slip af-slip-first">
            <div className="af-slip-head">
              <span className="af-slip-ic" style={{ background: 'var(--af-green-soft)', color: 'var(--af-green-deep)' }}><BosIcon name="school" /></span>
              <div><h3>SIPLah Eureka</h3><p>Untuk sekolah yang berbelanja dengan Dana BOS.</p></div>
            </div>
            <dl className="af-slip-data"><dt>Nama toko</dt><dd>PT. Agatha Felix Wijaya</dd><dt>ID mitra</dt><dd>1007443</dd></dl>
            <Button color="purple" size="lg" href={BOS_SIPLAH} target="_blank" rel="noopener" style={store}>Buka Toko di SIPLah <BosIcon name="out" /></Button>
          </article>
          <article className="af-slip">
            <div className="af-slip-head">
              <span className="af-slip-ic" style={{ background: 'var(--af-blue-soft)', color: 'var(--af-blue-deep)' }}><BosIcon name="gov" /></span>
              <div><h3>Katalog INAPROC</h3><p>Katalog Elektronik pemerintah dari LKPP, untuk instansi dan satuan kerja.</p></div>
            </div>
            <dl className="af-slip-data">
              <dt>Nama penyedia</dt><dd>Agatha Felix Wijaya, Kota Bekasi</dd>
              <dt>Sudah tayang</dt><dd>Clear holder A3, A4, B5, map kancing, map tali, zipper bag, clear sleeves, business file</dd>
            </dl>
            <Button color="purple" size="lg" href={BOS_INAPROC} target="_blank" rel="noopener" style={store}>Buka Toko di INAPROC <BosIcon name="out" /></Button>
          </article>
        </div>
        <div className="af-bos-how">
          <h3>Produk yang belum tayang, atau pakai logo sekolah</h3>
          <ol className="af-bos-steps">
            <li><b>Chat kami dulu.</b> Sebutkan produk dan jumlahnya, kirim logo sekolah bila ada.</li>
            <li><b>Harga disepakati.</b> Produknya kami siapkan di SIPLah atau INAPROC.</li>
            <li><b>Sekolah memesan dari akunnya.</b> Pemesanan dan pembayaran berjalan di sistem pengadaan.</li>
          </ol>
          <Button color="wa" size="lg" data-wa="pengadaan" href={window.waLink('Halo Agatha Felix, kami mau pesan map plastik lewat SIPLah atau INAPROC (Dana BOS). Bagaimana caranya?')} target="_blank" rel="noopener noreferrer"><window.WaGlyph2 /> Tanya Pesan lewat SIPLah</Button>
        </div>
      </div>
    </section>
  );
}

function ProdukStandarPage() {
  const { Badge, Button } = DS2p;
  const [filter, setFilter] = React.useState('semua');
  const [openSlug, setOpenSlug] = React.useState(null);
  const [readingPrices, setReadingPrices] = React.useState(false);
  React.useEffect(() => {
    if (!window.IntersectionObserver) return;
    const observer = new IntersectionObserver(([entry]) => setReadingPrices(entry.isIntersecting));
    observer.observe(document.getElementById('harga'));
    return () => observer.disconnect();
  }, []);
  const shown = KATALOG.filter((f) => filter === 'semua' || f.aud.includes(filter));
  const open = openSlug ? findSlug(openSlug) : null;
  const typeCount = shown.reduce((n, f) => n + f.variants.length, 0);
  // product_detail_open once per product family shown (not per variant), with
  // how it was opened: a card, a link or address with its #slug, or prev/next.
  const via = React.useRef('tautan');
  const famSlug = open ? open.fam.slug : null;
  React.useEffect(() => {
    if (famSlug && window.AFTracking && window.AFTracking.noteStep) {
      window.AFTracking.noteStep('product_detail_open', { product_id: famSlug, cta_position: via.current });
    }
    via.current = 'tautan';
  }, [famSlug]);

  // The URL hash names the open product type: shareable, and Back closes the sheet.
  React.useEffect(() => {
    const sync = () => setOpenSlug(slugFromHash(location.hash));
    sync();
    window.addEventListener('popstate', sync);
    window.addEventListener('hashchange', sync);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener('hashchange', sync);
    };
  }, []);

  function openProduct(slug) {
    via.current = 'kartu';
    history.pushState({ afDetail: true }, '', '#' + slug);
    setOpenSlug(slug);
  }
  function closeProduct() {
    if (history.state && history.state.afDetail) { history.back(); return; }
    history.replaceState(null, '', location.pathname + location.search);
    setOpenSlug(null);
  }
  function goTo(slug) {
    history.replaceState(history.state, '', '#' + slug);
    setOpenSlug(slug);
  }
  const navList = open && shown.includes(open.fam) ? shown : KATALOG;
  function step(dir) {
    via.current = 'navigasi';
    const i = navList.indexOf(open.fam);
    goTo(navList[(i + dir + navList.length) % navList.length].slug);
  }

  return (
    <div data-screen-label="Produk Standar">
      <window.HeaderV2 active="produk-standar.html" />
      <main>
        <section style={{ background: 'var(--af-green-tint)', position: 'relative', overflow: 'hidden' }}>
          <window.ConfettiV2 />
          <div className="af-ps-wrap af-ps-hero" style={wrapPS({ paddingBottom: 20, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 })}>
            <Badge color="green" dot>Siap Kirim Hari Ini</Badge>
            <h1 style={{ fontSize: 'var(--text-2xl)', maxWidth: 640 }}>
              Katalog Map Plastik <span style={{ color: 'var(--af-green-deep)' }}>Siap Pakai</span>
            </h1>
            <p style={{ margin: 0, fontSize: 'var(--text-md)', maxWidth: 520 }}>
              Map dokumen langsung dari pabrik: map bening, map kancing, map resleting, sampai clear holder. Tanpa nunggu produksi. Beli satuan, per lusin, atau grosir.
            </p>
          </div>
          <window.Wave fill="var(--af-paper)" />
        </section>

        <section style={{ background: 'var(--af-paper)' }}>
          <div className="af-ps-wrap af-ps-list" style={wrapPS({ paddingTop: 8 })}>
            {/* Visually hidden: keeps the outline h1 → h2 → h3 for the product cards. */}
            <h2 style={{ position: 'absolute', width: 1, height: 1, padding: 0, margin: -1, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap', border: 0 }}>
              Daftar Produk Map Plastik
            </h2>
            <nav className="af-ps-guide" aria-label="Panduan belanja">
              <a href="#harga">Bandingkan harga</a>
              <a href="/blog/jenis-map-plastik-dan-ukurannya/">Panduan jenis dan ukuran map</a>
            </nav>
            <div>
              <div className="af-ps-filters" role="group" aria-label="Filter produk">
                {FILTERS.map(([key, label, icon]) => {
                  const isOn = filter === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={isOn}
                      onClick={() => setFilter(key)}
                      style={{
                        fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '0.88rem', cursor: 'pointer',
                        background: isOn ? 'var(--af-green-deep)' : '#fff', color: isOn ? '#fff' : 'var(--af-ink)',
                        border: '2px solid var(--af-ink)', borderRadius: 999, padding: '9px 18px',
                        boxShadow: isOn ? '0 3px 0 var(--af-ink)' : 'none',
                        transition: 'all 160ms var(--ease-pop)',
                      }}
                    >
                      <window.AfLineIcon name={icon} /> {label}
                    </button>
                  );
                })}
              </div>
              <p className="af-ps-count" aria-live="polite" style={{ margin: '0 0 12px', fontSize: '.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                {shown.length} produk, {typeCount} tipe · ketuk untuk lihat detail
              </p>
              <div className="af-ps-grid">
                {shown.map((f, i) => <KatalogCard key={f.slug} fam={f} eager={i < 4} priority={i < 2} onOpen={() => openProduct(f.slug)} />)}
              </div>
            </div>
            <p style={{ textAlign: 'center', fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 28 }}>
              Harga di atas harga mulai. Untuk harga grosir per jumlah atau cek stok warna, chat kami dan sebutkan produk serta jumlahnya.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <Button color="wa" size="lg" data-wa="penutup" href={window.waLink('Halo Agatha Felix! Saya mau tanya katalog & daftar harga grosir.')} target="_blank" rel="noopener noreferrer"><window.WaGlyph2 /> Tanya Katalog &amp; Harga</Button>
            </div>
            <PriceComparison />
          </div>
        </section>

        <DanaBosSection />

        <section style={{ background: 'var(--af-blue-tint)' }}>
          <window.Wave fill="var(--af-purple-tint)" flip />
          <div style={wrapPS({ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap', paddingTop: 40, paddingBottom: 56 })}>
            <div>
              <h2 style={{ fontSize: 'var(--text-lg)' }}>Butuh yang ada logo-nya?</h2>
              <p style={{ margin: '6px 0 0', fontSize: '0.9rem' }}>Semua produk di atas bisa dicetak custom dengan logo &amp; warna institusimu.</p>
            </div>
            <Button color="purple" size="lg" href="produk-custom.html">Lihat Custom &amp; Rapor →</Button>
          </div>
        </section>
      </main>
      <window.FooterV2 />
      {!readingPrices && <window.FloatingWAV2 />}
      {open ? (
        <DetailSheet
          fam={open.fam}
          vi={open.vi}
          pos={navList.indexOf(open.fam)}
          total={navList.length}
          onClose={closeProduct}
          onStep={step}
          onVariant={(i) => goTo(open.fam.variants[i].slug)}
        />
      ) : null}
    </div>
  );
}

// The build reads KATALOG and mulaiDari for the Product structured data, so
// the schema always shows the same products and "Mulai" prices as the cards.
Object.assign(window, { ProdukStandarPage, AfStandar: { slugFromHash, KATALOG, mulaiDari } });
