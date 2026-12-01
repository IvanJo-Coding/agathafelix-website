// Website v2 — Simulator Desain: rapor, map ijazah, map sertifikat/seminar and
// clear holder. Controls on the left; on the right a stage that stays in view
// while scrolling, with two tabs: the live cover preview and "Inspirasi Desain
// AI", concept images from the owner's Cloudflare Worker (workers/ide-gila).
const DS2s = window.AgathaFelixDesignSystem_3557c1;

// [label, cover colour, spine colour]: hex, so lettering contrast can be checked.
const SIM_COLORS = [
  ['Oranye', '#E8542D', '#B23518'],
  ['Hijau', '#2BA84A', '#1B7431'],
  ['Ungu', '#5C3A9E', '#46297E'],
  ['Biru', '#38AEE8', '#13668F'],
  ['Hitam Elegan', '#2B2A28', '#141413'],
  ['Hijau Eksekutif', '#1E3B2F', '#10241B'],
  ['Navy', '#1F2F57', '#141F3B'],
  ['Maroon', '#7A2432', '#55161F'],
];
// The colour id the Inspirasi Desain AI worker knows for each cover swatch.
const SIM_COLOR_AI = ['oranye', 'hijau', 'ungu', 'biru', 'hitam', 'hijau-tua', 'navy', 'maroon'];
// The cover's lettering is printed with the logo's poly (hot print), so its
// colours are the poly colours the product sheets offer and we already produce
// ([label, colour, the sheet's poly id]). One colour for both, never two.
const SIM_POLY = [
  ['Emas', '#D4A93C', 'emas'],
  ['Silver', '#C3C7CC', 'silver'],
  ['Biru tua', '#1F3A6E', 'biru-tua'],
];
// Foil sheen for the preview lettering (biru tua stays flat, as it prints).
const FOIL = {
  emas: 'linear-gradient(135deg, #A9781F 0%, #F3D27A 45%, #C79A3A 60%, #8F6416 100%)',
  silver: 'linear-gradient(135deg, #8E949B 0%, #F2F4F6 45%, #B9BEC4 60%, #7D838A 100%)',
};

// What the visitor designs. Map products are the Map Jahit / Map Press sheets
// with a different cover title; the clear holder is the Clear Holder Poly sheet.
const SIM_JENIS = [
  { id: 'rapor', label: 'Rapor', judul: 'RAPOR', sub: 'LAPORAN HASIL BELAJAR', untuk: '' },
  { id: 'ijazah', label: 'Map Ijazah', judul: 'IJAZAH', sub: 'SURAT TANDA TAMAT BELAJAR', untuk: 'Map ijazah' },
  { id: 'sertifikat', label: 'Map Sertifikat', judul: 'SERTIFIKAT', sub: 'MAP SERTIFIKAT & SEMINAR', untuk: 'Map sertifikat / seminar' },
  { id: 'clear-holder', label: 'Clear Holder', judul: '', sub: '', untuk: '' },
];
const SIM_MODEL = [['jahit', 'Jahit'], ['press', 'Press']];
const SIM_JUMLAH = [50, 100, 200, 300];
const AI_PP = { 'abu-abu': 'abu', 'hijau-stabilo': 'hijau' };
const NAMA_MAX = 60;
// Below this cover/poly contrast the lettering is hard to read in the preview
// (biru tua on dark covers, emas/silver on light blue). Emas on oranye (1.66)
// stays above it: real foil catches the light.
const KONTRAS_MIN = 1.5;
// Starting design: navy cover with gold poly, the most common real rapor.
const AWAL_SAMPUL = 6;

// Inspirasi Desain AI styles: ids match TEMA in workers/ide-gila/src/index.js (test.mjs checks).
const SIM_TEMA = [
  ['minimalis', 'Minimalis'], ['batik', 'Batik'], ['klasik', 'Klasik'], ['ceria', 'Ceria anak'],
  ['alam', 'Alam & daun'], ['geometris', 'Geometris'], ['sains', 'Sains & teknologi'], ['nusantara', 'Kawung Nusantara'],
];

// WCAG contrast ratio of two #RRGGBB colours.
function kontras(a, b) {
  const lum = (hex) => {
    const n = parseInt(hex.slice(1), 16);
    return [n >> 16, (n >> 8) & 255, n & 255].map((v) => {
      const c = v / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    }).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
  };
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

const SIM_CSS_ID = 'af-simulator';
(function injectSimCss() {
  if (typeof document === 'undefined' || document.getElementById(SIM_CSS_ID)) return;
  const tag = document.createElement('style');
  tag.id = SIM_CSS_ID;
  tag.textContent = `
  #simulator .af-sim-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); gap: 40px; align-items: start; max-width: 980px; margin: 0 auto; }
  /* The stage stays beside the controls while they scroll past. */
  .af-sim-stage { position: sticky; top: 96px; display: grid; gap: 14px; }
  .af-sim-stage:not(.is-preview) { position: static; }
  .af-sim-stage { scroll-margin-top: 86px; }
  @media (max-width: 900px) {
    #simulator .af-sim-grid { grid-template-columns: minmax(0, 1fr); gap: 20px; }
    .af-sim-stage { order: -1; position: static; }
    /* Shell's stacked-layout rule left-aligns every flex column in #simulator,
       which shrank the name field, upload box and WA button to their content. */
    #simulator .af-sim-controls { align-items: stretch !important; }
  }
  /* Phones: the preview pins under the header, so every tap below shows its
     result. Inspirasi Desain AI scrolls normally (it is taller than a screen). */
  @media (max-width: 680px) {
    .af-sim-stage.is-preview { position: sticky; top: 74px; z-index: 5; background: var(--af-yellow-tint);
      margin: 0 calc(-1 * var(--container-pad)); padding: 10px var(--container-pad) 12px; border-bottom: 2px solid var(--af-ink); }
    .af-sim-stage.is-preview .af-sim-preview { height: 270px; align-items: flex-start; }
    .af-sim-stage.is-preview .af-sim-book { transform: scale(.64) rotate(1.5deg) !important; transform-origin: top center; }
    /* Focus and scrollIntoView keep fields below the pinned stage, never under it. */
    #simulator .af-sim-controls :is(button, input, a, label) { scroll-margin-top: 400px; scroll-margin-bottom: 24px; }
    .af-sim-controls { padding: 20px !important; gap: 18px !important; }
    body[data-sim-aktif] .af-fab { opacity: 0; visibility: hidden; }
  }
  .af-fab { transition: opacity .2s, visibility .2s; }
  .af-sim-tabs { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin: 0 auto 28px; }
  .af-sim-mode { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; padding: 4px; background: #fff; border: 2px solid var(--af-ink); border-radius: 999px; }
  .af-sim-mode button { min-height: 44px; border: 0; border-radius: 999px; background: transparent; color: var(--af-ink); cursor: pointer;
    font-family: var(--font-display); font-weight: 800; font-size: .9rem; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }
  .af-sim-mode button[aria-pressed="true"] { background: var(--af-ink); color: #fff; }
  .af-sim-chip { min-height: 44px; padding: 8px 16px; border-radius: 999px; border: 2px solid var(--af-ink); background: #fff; color: var(--af-ink);
    font-family: var(--font-display); font-weight: 800; font-size: .9rem; cursor: pointer; transition: transform 140ms var(--ease-pop); }
  .af-sim-chip[aria-pressed="true"] { background: var(--af-ink); color: #fff; box-shadow: 0 3px 0 var(--af-orange); }
  .af-sim-chip:disabled { opacity: .55; cursor: default; }
  .af-sim-swatch { width: 44px; height: 44px; border-radius: 50%; padding: 0; cursor: pointer; border: 2px solid var(--af-ink);
    box-shadow: 0 3px 0 rgba(43,42,40,.16); transition: transform 160ms var(--ease-pop); display: grid; place-items: center; }
  .af-sim-swatch[aria-pressed="true"] { box-shadow: 0 0 0 3px #fff, 0 0 0 6px var(--af-ink); transform: scale(1.06); }
  .af-sim-swatch svg { width: 20px; height: 20px; }
  #simulator button:focus-visible, #simulator a:focus-visible { outline: 3px solid var(--af-orange); outline-offset: 3px; }
  .af-sim-label { font-family: var(--font-display); font-weight: 800; font-size: .95rem; color: var(--text-heading); margin-bottom: 10px; }
  .af-sim-label small { color: var(--text-muted); font-weight: 700; font-size: inherit; }
  .af-sim-help { margin: -4px 0 10px; font-size: .8rem; line-height: 1.45; color: var(--text-body); }
  .af-sim-link { border: 0; padding: 0; background: none; font: inherit; font-weight: 800; color: var(--af-purple-deep); text-decoration: underline; text-underline-offset: 3px; cursor: pointer; min-height: 0; }
  .af-sim-warn { margin: 10px 0 0; font-size: .82rem; line-height: 1.45; color: var(--af-ink); background: var(--af-yellow-tint);
    border: 1.5px solid var(--af-ink); border-radius: 10px; padding: 8px 10px; }
  .af-sim-konfig { display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 10px; padding: 10px 12px; border-radius: 12px;
    background: var(--af-purple-tint); border: 1.5px solid var(--af-ink); font-size: .86rem; line-height: 1.45; color: var(--af-ink); }
  .af-sim-konfig span { width: 100%; font-size: .78rem; font-weight: 600; color: var(--text-muted); }
  .af-sim-konfig strong { font-family: var(--font-display); font-weight: 800; }
  .af-sim-konfig a, .af-sim-hint a { font-weight: 700; color: var(--af-purple-deep); }
  .af-sim-hint { margin: 0; font-size: .82rem; line-height: 1.5; color: var(--text-body); }
  .af-sim-harga { margin: 0; font-size: .86rem; line-height: 1.5; color: var(--af-ink); background: var(--af-paper); border-radius: 12px; padding: 10px 12px; }
  .af-ide { display: grid; gap: 14px; background: #fff; border: 2px solid var(--af-ink); border-radius: var(--radius-lg); padding: 18px; }
  .af-ide h3 { margin: 0; font-size: 1.1rem; }
  .af-ide p { margin: 0; font-size: .86rem; line-height: 1.5; }
  .af-ide-ringkas { display: inline-flex; flex-wrap: wrap; gap: 6px; }
  .af-ide-ringkas span { font-size: .78rem; font-weight: 700; padding: 3px 10px; border-radius: 999px; background: var(--af-paper); border: 1.5px solid var(--af-line, #EADFD2); color: var(--af-ink); }
  .af-ide-tema { display: flex; flex-wrap: wrap; gap: 8px; }
  .af-ide-out { aspect-ratio: 1; border: 2px solid var(--af-ink); border-radius: 14px; background: var(--af-paper); overflow: hidden;
    display: grid; place-items: center; text-align: center; padding: 16px; color: var(--text-body); font-size: .86rem; font-weight: 600; }
  .af-ide-out img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .af-ide-out.has-img { padding: 0; }
  .af-ide-note { font-size: .78rem !important; color: var(--text-muted); }
  .af-ide-actions { display: flex; flex-wrap: wrap; gap: 8px; }
  .af-ide-actions a, .af-ide-actions button.sec { min-height: 44px; display: inline-flex; align-items: center; gap: 8px; padding: 8px 16px; border-radius: 999px;
    border: 2px solid var(--af-ink); background: #fff; color: var(--af-ink); font-family: var(--font-display); font-weight: 800; font-size: .88rem;
    text-decoration: none; cursor: pointer; }
  @keyframes af-ide-pulse { 0%, 100% { opacity: .45; } 50% { opacity: 1; } }
  .af-ide-loading { animation: af-ide-pulse 1.4s ease-in-out infinite; }
  @media (prefers-reduced-motion: reduce) { .af-ide-loading { animation: none; } .af-fab { transition: none; } }
  /* The file input stays in the tab order (display:none took it out): hidden
     from view, while its label shows the focus ring. */
  .af-sim-upload { position: relative; }
  .af-sim-upload input { position: absolute; width: 1px; height: 1px; opacity: 0; overflow: hidden; }
  .af-sim-upload:focus-within { outline: 3px solid var(--af-blue-deep); outline-offset: 3px; }`;
  document.head.appendChild(tag);
})();

const jenisOf = (id) => SIM_JENIS.find((j) => j.id === id) || SIM_JENIS[0];

// The WhatsApp message. Linked to a product (p, with its draft d from the
// product sheet), it is that sheet's own message with the design added, so the
// model, specification, colour count and quantity all carry over. The cover
// colour is named once: the sheet's when it has one (a swatch picked here is
// written into the sheet), otherwise the simulator's. The lettering colour is
// the poly colour, also named once: the sheet's "Warna poly logo" line when it
// has one (again, a swatch picked here is written into the sheet).
// desain: { sampul, tulisan, nama, jenis (SIM_JENIS id, default rapor), model, jumlah,
//           konsep: { tema, link } of an Inspirasi Desain AI image the visitor made }.
function pesanSimulator(desain, p, d) {
  const j = jenisOf(desain.jenis);
  const ch = j.id === 'clear-holder';
  const sampulKey = ch ? 'warna-pp' : 'warna-sampul';
  const sampulSheet = p && (d.raw[sampulKey] || '').trim();
  const polySheet = p && d.raw.poly;
  const lines = [];
  if (!p && desain.model) lines.push('- Model: ' + desain.model);
  if (p && j.untuk) lines.push('- Untuk: ' + j.untuk);
  if (!sampulSheet) lines.push('- Warna sampul' + (ch ? ' PP' : '') + ': ' + desain.sampul);
  if (!polySheet) lines.push('- Warna poly tulisan & logo: ' + desain.tulisan);
  if (desain.nama) lines.push('- Nama ' + (j.id === 'sertifikat' ? 'instansi' : 'sekolah') + ' di sampul: ' + desain.nama);
  if (desain.konsep) lines.push('- Konsep AI yang saya suka (gaya ' + desain.konsep.tema.toLowerCase() + '): ' + desain.konsep.link);
  if (!p) {
    const apa = j.id === 'rapor' ? 'rapor' : j.label.toLowerCase();
    const jumlah = desain.jumlah ? 'Jumlah: ' + desain.jumlah + ' pcs' + (desain.jumlah >= 300 ? ' atau lebih' : '') : 'Jumlah: ... pcs (minimal 50 pcs per warna)';
    return ['Halo Agatha Felix! Saya mau pesan ' + apa + ' custom sesuai simulator:', ...lines,
      jumlah, '', 'Logo saya kirim di chat ini.'].join('\n');
  }
  const pesan = window.AfCustom.pesanDraft(p, d).split('\n');
  const judul = j.id === 'rapor' ? 'Desain dari simulator rapor:' : 'Desain dari simulator (' + j.label + '):';
  // Before the closing note about the logo or sample photo; nothing to add when the sheet says it all.
  if (lines.length) pesan.splice(pesan.length - 2, 0, '', judul, ...lines);
  return pesan.join('\n');
}

// The message for an AI concept: only ids picked from our lists, never typed
// text, plus the concept's own link (it holds nothing but those ids).
function pesanIde({ jenis, model, sampul, tulisan, tema, gambar, jumlah }) {
  const j = jenisOf(jenis);
  return ['Halo Agatha Felix! Saya tertarik dengan konsep dari Inspirasi Desain AI di website:',
    '- Produk: ' + j.label + (model ? ' (' + model + ')' : ''),
    '- Warna sampul: ' + sampul, '- Warna poly: ' + tulisan, '- Gaya hiasan: ' + tema,
    ...(jumlah ? ['- Perkiraan jumlah: ' + jumlah + ' pcs' + (jumlah >= 300 ? ' atau lebih' : '')] : []),
    ...(gambar ? ['', 'Gambar konsep: ' + gambar] : []),
    '', 'Mohon dibantu desain final dan penawarannya.'].join('\n');
}

// The concept image URL for a design, or null when the worker is not set up.
function ideUrl(base, q) {
  if (!base) return null;
  const params = new URLSearchParams({ produk: q.produk, warna: q.warna, poly: q.poly, tema: q.tema, v: String(q.v) });
  if (q.model) params.set('model', q.model);
  return base.replace(/\/$/, '') + '/ide?' + params;
}

function InspirasiAI({ base, jenis, model, modelLabel, warnaAi, polyId, sampul, tulisan, jumlah, onKonsep }) {
  const { Button } = DS2s;
  const [tema, setTema] = React.useState('klasik');
  const [v, setV] = React.useState(1);
  const [state, setState] = React.useState({ status: 'idle' });
  const lastUrl = React.useRef(null);
  React.useEffect(() => () => { if (lastUrl.current) URL.revokeObjectURL(lastUrl.current); }, []);
  const temaLabel = (SIM_TEMA.find(([id]) => id === tema) || SIM_TEMA[0])[1];
  const j = jenisOf(jenis);
  const isCh = jenis === 'clear-holder';
  const q = { produk: jenis, model: isCh ? '' : model, warna: warnaAi, poly: polyId, tema };

  async function buat(variasi) {
    const url = ideUrl(base, { ...q, v: variasi });
    setV(variasi);
    setState({ status: 'loading' });
    if (window.AFTracking && window.AFTracking.noteStep) window.AFTracking.noteStep('ide_generate', { product_id: jenis, ide_tema: tema });
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(res.status === 429 ? 'Terlalu banyak permintaan. Tunggu sebentar, lalu coba lagi.'
        : res.status === 503 ? 'Kuota konsep AI hari ini sudah habis. Coba lagi besok, atau langsung chat kami.' : 'Konsep belum berhasil dibuat. Coba lagi.');
      const blob = await res.blob();
      if (lastUrl.current) URL.revokeObjectURL(lastUrl.current);
      lastUrl.current = URL.createObjectURL(blob);
      // The concept keeps the choices it was made from, so its WhatsApp message
      // names the style shown even after another style chip is tapped.
      setState({ status: 'done', src: lastUrl.current, blob, link: url, temaLabel, sampul, tulisan, modelLabel: isCh ? '' : modelLabel,
        alt: 'Konsep AI ' + j.label.toLowerCase() + ' warna ' + sampul.toLowerCase() + ', gaya ' + temaLabel.toLowerCase() });
      if (onKonsep) onKonsep({ tema: temaLabel, link: url });
    } catch (err) {
      setState({ status: 'error', message: err && err.message && !/fetch/i.test(err.message) ? err.message : 'Tidak tersambung ke layanan AI. Periksa koneksi, lalu coba lagi.' });
    }
  }

  // Phones save through the share sheet (iOS opens a blob download as a tab).
  async function unduh(e) {
    const file = state.blob && typeof File !== 'undefined' ? new File([state.blob], 'konsep-' + jenis + '-agatha-felix.jpg', { type: state.blob.type || 'image/jpeg' }) : null;
    if (file && navigator.canShare && navigator.canShare({ files: [file] }) && /Android|iPhone|iPad/i.test(navigator.userAgent)) {
      e.preventDefault();
      try { await navigator.share({ files: [file], title: 'Konsep desain Agatha Felix' }); } catch (_) { /* closed */ }
    }
  }

  const dibuat = state.status === 'done' ? state : null;
  const pesan = pesanIde({ jenis, model: dibuat ? dibuat.modelLabel : isCh ? '' : modelLabel, sampul: dibuat ? dibuat.sampul : sampul,
    tulisan: dibuat ? dibuat.tulisan : tulisan, tema: dibuat ? dibuat.temaLabel : temaLabel, gambar: dibuat ? dibuat.link : '', jumlah });
  return (
    <div className="af-ide" aria-labelledby="af-ide-judul">
      <div style={{ display: 'grid', gap: 6 }}>
        <h3 id="af-ide-judul">Inspirasi Desain AI</h3>
        <p>Belum ada bayangan? Pilih gaya hiasan, AI membuat contoh konsep dari pilihanmu. Nama dan logo tidak dikirim ke AI.</p>
        <div className="af-ide-ringkas" aria-label="Pilihan yang dipakai">
          <span>{j.label}{isCh ? '' : ' · ' + modelLabel}</span><span>{sampul}</span><span>Poly {tulisan.toLowerCase()}</span>
        </div>
      </div>
      <div>
        <div className="af-sim-label">Gaya hiasan</div>
        <div className="af-ide-tema">
          {SIM_TEMA.map(([id, label]) => (
            <button key={id} type="button" className="af-sim-chip" aria-pressed={tema === id} onClick={() => setTema(id)}>{label}</button>
          ))}
        </div>
      </div>
      <Button color="orange" size="lg" onClick={() => buat(1)} disabled={state.status === 'loading'}>
        <window.AfLineIcon name="sparkle" /> {state.status === 'loading' ? 'Membuat konsep…' : 'Buat konsep'}
      </Button>
      <div className={'af-ide-out' + (state.status === 'done' ? ' has-img' : '')} aria-live="polite">
        {state.status === 'done' ? <img src={state.src} alt={state.alt} width="1024" height="1024" />
          : state.status === 'loading' ? <span className="af-ide-loading">Membuat konsep {j.label.toLowerCase()}…<br />sekitar 10 detik</span>
          : state.status === 'error' ? <span role="alert">{state.message}</span>
          : <span>Konsep akan tampil di sini.</span>}
      </div>
      {state.status === 'done' ? (
        <div className="af-ide-actions">
          <a href={window.waLink(pesan)} data-wa="ide" target="_blank" rel="noopener noreferrer" style={{ background: 'var(--af-wa)', boxShadow: '0 3px 0 var(--af-wa-deep)' }}>
            <window.WaGlyph2 /> Kirim konsep ini via WA
          </a>
          <button type="button" className="sec" onClick={() => buat((v % 3) + 1)}>Konsep lain</button>
          <a href={state.src} download={'konsep-' + jenis + '-agatha-felix.jpg'} onClick={unduh}>Unduh gambar</a>
        </div>
      ) : null}
      <p className="af-ide-note">Gambar AI adalah ilustrasi, bukan foto produk kami. Desain final dan mockup tetap dibuat tim kami sebelum produksi.</p>
    </div>
  );
}

// order: useCustomDrafts() from the page. Its simDari is the rapor product
// the visitor configured last, whose draft goes along with the design.
function SimulatorRapor({ order }) {
  const { Button, Input } = DS2s;
  const C = window.AfCustom;
  const [jenis, setJenis] = React.useState('rapor');
  const [model, setModel] = React.useState('jahit');
  const [mode, setMode] = React.useState('pratinjau');
  const [color, setColor] = React.useState(AWAL_SAMPUL);
  const [accent, setAccent] = React.useState(0);
  const [pp, setPp] = React.useState('biru');
  const [jumlah, setJumlah] = React.useState(null);
  // The latest Inspirasi Desain AI concept, sent with the main button as well.
  const [konsep, setKonsep] = React.useState(null);
  // Empty by default: a prefilled sample name used to travel into real enquiries.
  const [nama, setNama] = React.useState('');
  const [logo, setLogo] = React.useState(null);
  const started = React.useRef(false);
  const sectionRef = React.useRef(null);
  const stageRef = React.useRef(null);
  // Switching tabs changes the stage's height (and on phones whether it is
  // pinned), so bring its top back into view instead of leaving the visitor
  // a screen away from what they opened.
  function gantiMode(m) {
    setMode(m);
    requestAnimationFrame(() => {
      const el = stageRef.current;
      if (el && el.getBoundingClientRect().top < 0 && el.scrollIntoView) el.scrollIntoView({ block: 'start' });
    });
  }
  const isCh = jenis === 'clear-holder';
  const j = jenisOf(jenis);

  // Phones: the floating WhatsApp bubble hides while the simulator is on screen;
  // its own button sends the design, the bubble only a generic question.
  React.useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) document.body.setAttribute('data-sim-aktif', '');
      else document.body.removeAttribute('data-sim-aktif');
    }, { rootMargin: '-30% 0px -30% 0px' });
    io.observe(el);
    return () => { io.disconnect(); document.body.removeAttribute('data-sim-aktif'); };
  }, []);

  // Map products: the sheet the visitor configured last (Map Jahit or Map Press).
  // Clear holder: the Clear Holder Poly sheet, once the visitor has used it.
  const chProduk = C.CUSTOM_PRODUK.find((x) => x.slug === 'clear-holder-poly');
  const dari = isCh ? (order && order.drafts[chProduk.slug] ? chProduk : null)
    : order && order.simDari ? C.CUSTOM_PRODUK.find((x) => x.slug === order.simDari) : null;
  const draft = dari ? order.drafts[dari.slug] || C.DRAFT_BARU : null;
  // Linked to a sheet, the model is that sheet's construction.
  const modelShown = !isCh && dari ? dari.fixed.konstruksi : model;
  const modelLabel = (SIM_MODEL.find(([id]) => id === modelShown) || SIM_MODEL[0])[1];

  // Linked to a product, the cover colour is the sheet's: a swatch picked here
  // is written into the draft, and a sheet colour that names a swatch shows it.
  // One with no swatch (e.g. "navy") keeps the preview as it is.
  const sampulDraft = draft && !isCh ? (draft.raw['warna-sampul'] || '').trim() : '';
  const iDraft = SIM_COLORS.findIndex(([label]) => label.toLowerCase() === sampulDraft.toLowerCase());
  const shown = iDraft >= 0 ? iDraft : color;
  const sampulLain = !!sampulDraft && iDraft < 0;
  const [, base, deep] = SIM_COLORS[shown];
  // Clear holder covers: the Clear Holder Poly sheet's PP stock colours.
  const ppOptions = chProduk.fields.find((f) => f.id === 'warna-pp').options.filter((op) => op.id !== 'lain');
  const ppShown = isCh && draft && draft.raw['warna-pp'] && ppOptions.some((op) => op.id === draft.raw['warna-pp']) ? draft.raw['warna-pp'] : pp;
  const ppOp = ppOptions.find((op) => op.id === ppShown) || ppOptions[0];
  // The same for the lettering: a poly picked in the sheet shows here; one we
  // have no swatch for (merah, hologram...) is named, in its own colour.
  const polyDraft = draft ? draft.raw.poly : undefined;
  const iPoly = SIM_POLY.findIndex(([, , id]) => id === polyDraft);
  const tulisanIdx = iPoly >= 0 ? iPoly : accent;
  const polyLain = !!polyDraft && iPoly < 0 ? (C.POLY || []).find((op) => op.id === polyDraft) || { label: polyDraft } : null;
  const accentColor = polyLain ? (/^#/.test(polyLain.hex || '') ? polyLain.hex : '#C3C7CC') : SIM_POLY[tulisanIdx][1];
  const tulisan = polyLain ? polyLain.label : SIM_POLY[tulisanIdx][0];
  const polyId = polyLain ? null : SIM_POLY[tulisanIdx][2];
  const sampulNama = isCh ? ppOp.label : SIM_COLORS[shown][0];
  const coverHex = isCh ? (ppOp.hex || '#F4F6F8') : base;
  // Lettering a buyer could not read on the cover they picked.
  const kurangTerbaca = /^#[0-9A-F]{6}$/i.test(accentColor) && kontras(coverHex, accentColor) < KONTRAS_MIN;
  // Advice that works: the other poly colours readable on this cover.
  const polyCocok = SIM_POLY.filter(([, hex], i) => i !== tulisanIdx && kontras(coverHex, hex) >= KONTRAS_MIN);

  // simulator_start, once: the first change to the design.
  function mulai() {
    if (started.current) return;
    started.current = true;
    if (window.AFTracking && window.AFTracking.noteStep) window.AFTracking.noteStep('simulator_start', { sim_source: dari ? 'konfigurator' : 'langsung' });
  }
  function pilihSampul(i) {
    mulai();
    setColor(i);
    if (dari) order.ubah(dari, { raw: { ...draft.raw, 'warna-sampul': SIM_COLORS[i][0] } });
  }
  function pilihPp(id) {
    mulai();
    setPp(id);
    if (dari) order.ubah(dari, { raw: { ...draft.raw, 'warna-pp': id } });
  }
  function pilihTulisan(i) {
    mulai();
    setAccent(i);
    if (dari) order.ubah(dari, { raw: { ...draft.raw, poly: SIM_POLY[i][2] } });
  }

  const onLogo = (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    mulai();
    const reader = new FileReader();
    reader.onload = (ev) => setLogo(ev.target.result);
    reader.readAsDataURL(f);
  };

  const pesanWA = pesanSimulator({ sampul: sampulNama, tulisan, nama: nama.trim(), jenis, model: isCh ? '' : modelLabel, jumlah, konsep }, dari, draft);
  const kisaran = !isCh && (jenis === 'rapor' || jenis === 'ijazah') ? C.CUSTOM_PRODUK.find((x) => x.slug === 'map-jahit').kisaran100 : null;

  const centang = (dark) => (
    <svg viewBox="0 0 24 24" fill="none" stroke={dark ? '#fff' : 'var(--af-ink)'} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10" /></svg>
  );
  const terang = (hex) => !hex || kontras(hex, '#FFFFFF') < 2.2;
  const ppSwatch = (op) => (op.hex ? op.hex : 'repeating-linear-gradient(45deg,#fff 0 6px,#e9eef2 6px 12px)');

  // Lettering: foil sheen for emas/silver, flat for the rest.
  const foil = !polyLain && FOIL[polyId];
  const huruf = (extra) => ({
    color: accentColor, transition: 'color 300ms ease', ...extra,
    ...(foil ? { backgroundImage: foil, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' } : {}),
  });
  const lightCover = isCh && /^(bening|putih-susu|kuning|hijau-stabilo)$/.test(ppOp.id);
  const placeholderInk = lightCover ? 'rgba(43,42,40,.6)' : 'rgba(255,255,255,.8)';
  const panjang = nama.length > 28;

  return (
    <section id="simulator" ref={sectionRef} style={{ background: 'var(--af-yellow-tint)', position: 'relative', overflowX: 'clip' }}>
      <window.ConfettiV2 />
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', position: 'relative', zIndex: 1, padding: '72px var(--container-pad)' }}>
        <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 24px', display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', background: 'var(--af-yellow)', border: '2px solid var(--af-ink)', color: 'var(--af-ink)', fontFamily: 'var(--font-display)', fontSize: '0.8rem', fontWeight: 800, padding: '6px 16px', borderRadius: 999 }}><window.AfLineIcon name="palette" style={{ marginRight: 6 }} />SIMULATOR DESAIN</span>
          <h2 style={{ fontSize: 'var(--text-xl)', textWrap: 'balance' }}>Coba Desain Map Custom Sekolah atau Kantormu</h2>
          <p style={{ margin: 0, fontSize: '0.9rem' }}>Pilih produk, warna, dan poly, tulis nama, pasang logo: pratinjaunya berubah langsung. Butuh contoh? Buka tab Inspirasi Desain AI.</p>
        </div>

        <div className="af-sim-tabs" role="group" aria-label="Produk yang didesain">
          {SIM_JENIS.map((x) => (
            <button key={x.id} type="button" className="af-sim-chip" aria-pressed={jenis === x.id} onClick={() => { mulai(); setJenis(x.id); }}>{x.label}</button>
          ))}
        </div>

        <div className="af-sim-grid">
          {/* controls */}
          <div className="af-sim-controls" style={{ background: '#fff', border: '2px solid var(--af-ink)', borderRadius: 'var(--radius-lg)', boxShadow: '0 5px 0 var(--af-ink)', padding: 26, display: 'flex', flexDirection: 'column', gap: 22 }}>
            {!isCh ? (
              <div>
                <div className="af-sim-label">Model <small>· {dari ? modelLabel + ', sesuai pilihan produk' : modelLabel}</small></div>
                <p className="af-sim-help">Jahit: tepi dijahit, paling banyak dipesan. Press: tanpa jahitan, kesan resmi.</p>
                <div style={{ display: 'flex', gap: 8 }}>
                  {SIM_MODEL.map(([id, label]) => (
                    <button key={id} type="button" className="af-sim-chip" aria-pressed={modelShown === id} disabled={!!dari} onClick={() => { mulai(); setModel(id); }}>{label}</button>
                  ))}
                </div>
              </div>
            ) : null}
            <div>
              <div className="af-sim-label">Warna sampul{isCh ? ' PP' : ''} <small>· {sampulLain ? 'sesuai pilihan produk' : sampulNama}</small></div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {isCh ? ppOptions.map((op) => (
                  <button key={op.id} type="button" className="af-sim-swatch" title={op.label} aria-label={'Warna sampul PP ' + op.label} aria-pressed={ppShown === op.id} onClick={() => pilihPp(op.id)} style={{ background: ppSwatch(op) }}>{ppShown === op.id ? centang(!terang(op.hex)) : null}</button>
                )) : SIM_COLORS.map(([label, bg], i) => (
                  <button key={label} type="button" className="af-sim-swatch" title={label} aria-label={'Warna sampul ' + label} aria-pressed={!sampulLain && shown === i} onClick={() => pilihSampul(i)} style={{ background: bg }}>{!sampulLain && shown === i ? centang(!terang(bg)) : null}</button>
                ))}
              </div>
            </div>
            <div>
              <div className="af-sim-label">Warna poly tulisan &amp; logo <small>· {polyLain ? tulisan + ', sesuai pilihan produk' : tulisan}</small></div>
              <p className="af-sim-help">Poly: tulisan dan logo dicetak foil (hot print) yang ditekan panas ke sampul.</p>
              <div style={{ display: 'flex', gap: 10 }}>
                {SIM_POLY.map(([label, bg], i) => (
                  <button key={label} type="button" className="af-sim-swatch" title={label} aria-label={'Warna poly ' + label} aria-pressed={!polyLain && tulisanIdx === i} onClick={() => pilihTulisan(i)} style={{ background: FOIL[SIM_POLY[i][2]] || bg }}>{!polyLain && tulisanIdx === i ? centang(!terang(bg)) : null}</button>
                ))}
              </div>
              {kurangTerbaca ? (
                <p className="af-sim-warn" role="status">Poly {tulisan.toLowerCase()} kurang terlihat di sampul {sampulNama.toLowerCase()}. {polyCocok.length
                    ? <>Coba {polyCocok.map(([label, , id], k) => <React.Fragment key={id}>{k ? ' atau ' : ''}<button type="button" className="af-sim-link" onClick={() => pilihTulisan(SIM_POLY.findIndex((x) => x[2] === id))}>{label}</button></React.Fragment>)}.</>
                    : 'Coba sampul yang lebih gelap, seperti Navy atau Maroon.'}</p>
              ) : null}
            </div>
            <div>
              <div className="af-sim-label">Nama sekolah / instansi <small>· opsional</small></div>
              <Input placeholder={jenis === 'sertifikat' ? 'cth: PT Maju Bersama' : 'cth: SD Ceria Nusantara'} aria-label="Nama sekolah atau instansi" maxLength={NAMA_MAX} value={nama} onChange={(e) => { mulai(); setNama(e.target.value.slice(0, NAMA_MAX)); }} />
            </div>
            <div>
              <div className="af-sim-label">Logo <small>· opsional</small></div>
              <label
                className="af-sim-upload"
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, cursor: 'pointer',
                  border: '2px dashed var(--af-ink-3)', borderRadius: 'var(--radius-sm)', padding: '14px 16px', minHeight: 52,
                  fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-body)', background: 'var(--af-paper)',
                }}
              >
                <input type="file" accept="image/*" onChange={onLogo} />
                {logo ? '✓ Logo terpasang, klik untuk ganti' : 'Unggah logo (PNG/JPG)'}
              </label>
            </div>
            {dari ? null : (
              <div>
                <div className="af-sim-label">Perkiraan jumlah</div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {SIM_JUMLAH.map((n) => (
                    <button key={n} type="button" className="af-sim-chip" aria-pressed={jumlah === n} onClick={() => { mulai(); setJumlah(jumlah === n ? null : n); }}>{n >= 300 ? n + '+' : n} pcs</button>
                  ))}
                </div>
              </div>
            )}
            <p className="af-sim-harga">
              {kisaran ? <>Rata-rata <strong>{kisaran}/pcs</strong> untuk 100 pcs. Minimal 50 pcs per warna; harga akhir sesuai spesifikasi.</>
                : <>Minimal 50 pcs per warna. Harganya kami hitung dari spesifikasi dan jumlah, lalu kami kirim lewat WhatsApp.</>}
            </p>
            {/* Only the product name and counts are shown here: nothing typed lands in the page. */}
            {dari ? (
              <div className="af-sim-konfig">
                <span>Ikut terkirim dari pilihan produk:</span>
                <strong>{dari.name} · {C.ringkasDraft(draft)}</strong>
                <a href={'#custom-' + dari.slug}>Ubah pilihan</a>
              </div>
            ) : (
              <p className="af-sim-hint">
                {isCh ? <>Ukuran dan isi lembar bisa diatur di <a href="#custom-clear-holder-poly">Clear Holder Poly</a>; pilihannya ikut terkirim bersama desain ini.</>
                  : <>Bahan, isi lembar, dan tambahan bisa diatur di <a href="#custom-map-jahit">Map Jahit</a> atau <a href="#custom-map-press">Map Press</a>; semuanya ikut terkirim bersama desain ini.</>}
              </p>
            )}
            <Button color="wa" size="lg" data-wa="simulator" {...window.waPribadi(pesanWA)} target="_blank" rel="noopener noreferrer">
              <window.WaGlyph2 /> Pesan Desain Ini via WA
            </Button>
            {konsep ? <p className="af-sim-hint" style={{ marginTop: -10 }}>Konsep AI gaya {konsep.tema.toLowerCase()} ikut terkirim sebagai link.</p> : null}
            {logo ? <p className="af-sim-hint" style={{ marginTop: -10 }}>Setelah chat terbuka, lampirkan logo Anda supaya kami buatkan mockup-nya.</p> : null}
          </div>

          {/* stage: live preview or Inspirasi Desain AI, beside the controls */}
          <div ref={stageRef} className={'af-sim-stage' + (mode === 'pratinjau' ? ' is-preview' : '')}>
            {window.AF_IDE ? (
              <div className="af-sim-mode" role="group" aria-label="Tampilan">
                <button type="button" aria-pressed={mode === 'pratinjau'} onClick={() => gantiMode('pratinjau')}>Pratinjau</button>
                <button type="button" aria-pressed={mode === 'ai'} onClick={() => gantiMode('ai')}><window.AfLineIcon name="sparkle" /> Inspirasi AI</button>
              </div>
            ) : null}
            {/* live mockup. Masked for Clarity: it shows the typed school name and the uploaded logo. */}
            <div className="af-sim-preview" data-clarity-mask="true" hidden={mode !== 'pratinjau'} style={{ display: mode === 'pratinjau' ? 'flex' : 'none', justifyContent: 'center', padding: '8px 0 12px' }}>
              <div
                className="af-sim-book"
                role="img"
                aria-label={'Pratinjau ' + j.label.toLowerCase() + ' warna ' + sampulNama.toLowerCase() + ' dengan poly ' + tulisan.toLowerCase()}
                style={{
                  width: 300, height: 410, background: isCh ? ppSwatch(ppOp) : base, border: '2px solid var(--af-ink)',
                  borderRadius: isCh ? '10px 14px 14px 10px' : '14px 22px 22px 14px', boxShadow: '0 8px 0 var(--af-ink)',
                  position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center',
                  justifyContent: 'center', gap: 16, padding: 28, boxSizing: 'border-box', overflow: 'hidden',
                  transform: 'rotate(1.5deg)', transition: 'background 300ms ease',
                }}
              >
                {isCh ? (
                  <>
                    {/* clear sleeves showing through the PP cover */}
                    {[0, 1, 2].map((k) => (
                      <div key={k} aria-hidden="true" style={{ position: 'absolute', top: 18 + k * 6, right: 10 + k * 4, bottom: 18 + k * 6, left: 34, borderRadius: 6, border: '1.5px solid rgba(255,255,255,.55)', background: 'rgba(255,255,255,.12)' }}></div>
                    ))}
                    <div aria-hidden="true" style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 26, background: 'rgba(0,0,0,.12)', borderRight: '2px solid rgba(43,42,40,.35)' }}></div>
                  </>
                ) : (
                  <>
                    {/* leatherette grain over the cover */}
                    <div aria-hidden="true" style={{ position: 'absolute', inset: 0, opacity: 0.18, mixBlendMode: 'multiply',
                      backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")" }}></div>
                    {/* spine */}
                    <div aria-hidden="true" style={{ position: 'absolute', left: 10, top: 10, bottom: 10, width: 5, borderRadius: 4, background: deep, transition: 'background 300ms ease' }}></div>
                    {/* stitched edge (jahit) or pressed frame (press) */}
                    <div aria-hidden="true" style={{ position: 'absolute', inset: modelShown === 'jahit' ? 12 : 18, left: modelShown === 'jahit' ? 24 : 30, borderRadius: 12,
                      border: modelShown === 'jahit' ? '2px dashed rgba(255,255,255,.5)' : '1.5px solid ' + accentColor, opacity: modelShown === 'jahit' ? 1 : 0.6 }}></div>
                  </>
                )}
                <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, maxWidth: 230 }}>
                  {logo ? (
                    <img src={logo} alt="Logo" style={{ width: 84, height: 84, objectFit: 'contain', background: '#fff', borderRadius: 14, border: '2px solid var(--af-ink)', padding: 8, boxSizing: 'border-box' }} />
                  ) : (
                    <div style={{ width: 84, height: 84, borderRadius: 14, border: '2px dashed ' + placeholderInk, display: 'flex', alignItems: 'center', justifyContent: 'center', color: placeholderInk, fontSize: 12, fontWeight: 800, textAlign: 'center', padding: 6, boxSizing: 'border-box' }}>LOGO</div>
                  )}
                  {j.judul ? (
                    <div style={{ textAlign: 'center' }}>
                      <div style={huruf({ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 28, lineHeight: 1.1 })}>{j.judul}</div>
                      <div style={huruf({ fontFamily: 'var(--font-body)', fontWeight: 800, fontSize: 11, letterSpacing: '0.12em', marginTop: 4 })}>{j.sub}</div>
                    </div>
                  ) : null}
                  <div style={{ width: 130, height: 2, background: foil || accentColor, opacity: .8 }}></div>
                  <div style={huruf({ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: panjang ? 15 : 20, textAlign: 'center', lineHeight: 1.3, minHeight: 44, overflowWrap: 'anywhere' })}>{nama || (jenis === 'sertifikat' ? 'Nama Instansimu' : 'Nama Sekolahmu')}</div>
                </div>
              </div>
            </div>
            {window.AF_IDE && mode === 'ai' ? (
              <InspirasiAI base={window.AF_IDE} jenis={jenis} model={modelShown} modelLabel={modelLabel} sampul={sampulNama} tulisan={tulisan}
                warnaAi={isCh ? (AI_PP[ppOp.id] || ppOp.id) : SIM_COLOR_AI[shown]} polyId={polyId || 'emas'} jumlah={dari ? null : jumlah} onKonsep={setKonsep} />
            ) : null}
          </div>
        </div>
      </div>
      <window.Wave fill="var(--af-paper)" />
    </section>
  );
}

Object.assign(window, { SimulatorRapor, AfSimulator: { pesanSimulator, pesanIde, ideUrl, kontras, KONTRAS_MIN, SIM_TEMA, SIM_COLOR_AI, SIM_JENIS } });
