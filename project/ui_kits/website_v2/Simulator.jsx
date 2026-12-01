// Website v2 — Simulator Desain: rapor, map ijazah, map sertifikat/seminar and
// clear holder. Pick product, model, colours, name and logo → live mockup, the
// starting price and a WhatsApp message with the whole spec. "Ide Gila" asks the
// owner's Cloudflare Worker (workers/ide-gila) for an AI concept image.
const DS2s = window.AgathaFelixDesignSystem_3557c1;

const SIM_COLORS = [
  ['Oranye', 'var(--af-orange)', 'var(--af-orange-deep)'],
  ['Hijau', 'var(--af-green)', 'var(--af-green-deep)'],
  ['Ungu', 'var(--af-purple)', 'var(--af-purple-deep)'],
  ['Biru', 'var(--af-blue)', 'var(--af-blue-deep)'],
  ['Hitam Elegan', '#2B2A28', '#141413'],
  ['Hijau Eksekutif', '#1E3B2F', '#10241B'],
  ['Navy', '#1F2F57', '#141F3B'],
  ['Maroon', '#7A2432', '#55161F'],
];
// The colour id the Ide Gila worker knows for each cover swatch.
const SIM_COLOR_AI = ['oranye', 'hijau', 'ungu', 'biru', 'hitam', 'hijau-tua', 'navy', 'maroon'];
// The cover's lettering is printed with the logo's poly (hot print), so its
// colours are the poly colours the product sheets offer and we already produce
// ([label, colour, the sheet's poly id]). One colour for both, never two.
const SIM_POLY = [
  ['Emas', '#D4A93C', 'emas'],
  ['Silver', '#C3C7CC', 'silver'],
  ['Biru tua', '#1F3A6E', 'biru-tua'],
];

// What the visitor designs. Map products are the Map Jahit / Map Press sheets
// with a different cover title; the clear holder is the Clear Holder Poly sheet.
const SIM_JENIS = [
  { id: 'rapor', label: 'Rapor', judul: 'RAPOR', sub: 'LAPORAN HASIL BELAJAR', untuk: '' },
  { id: 'ijazah', label: 'Map Ijazah', judul: 'IJAZAH', sub: 'SURAT TANDA TAMAT BELAJAR', untuk: 'Map ijazah' },
  { id: 'sertifikat', label: 'Map Sertifikat', judul: 'SERTIFIKAT', sub: 'MAP SERTIFIKAT & SEMINAR', untuk: 'Map sertifikat / seminar' },
  { id: 'clear-holder', label: 'Clear Holder', judul: '', sub: '', untuk: '' },
];
const SIM_MODEL = [['jahit', 'Jahit', 'map-jahit'], ['press', 'Press', 'map-press']];
const AI_PP = { 'abu-abu': 'abu', 'hijau-stabilo': 'hijau' };

// Ide Gila themes: ids match TEMA in workers/ide-gila/src/index.js (test.mjs checks).
const SIM_TEMA = [
  ['minimalis', 'Minimalis'], ['batik', 'Batik'], ['ceria', 'Ceria anak'], ['klasik', 'Klasik elegan'],
  ['alam', 'Alam & daun'], ['geometris', 'Geometris'], ['sains', 'Sains & teknologi'], ['nusantara', 'Ornamen Nusantara'],
];

// Phones: the cover preview comes first and is scaled down, so every colour
// tap shows its result right above the swatches instead of a screen below.
const SIM_CSS_ID = 'af-simulator';
(function injectSimCss() {
  if (typeof document === 'undefined' || document.getElementById(SIM_CSS_ID)) return;
  const tag = document.createElement('style');
  tag.id = SIM_CSS_ID;
  tag.textContent = `
  @media (max-width: 900px) {
    #simulator .af-sim-grid { grid-template-columns: minmax(0, 1fr) !important; }
    .af-sim-preview { order: -1; min-width: 0; }
    /* Shell's stacked-layout rule left-aligns every flex column in #simulator,
       which shrank the name field, upload box and WA button to their content. */
    #simulator .af-sim-controls { align-items: stretch !important; }
  }
  @media (max-width: 680px) {
    .af-sim-grid { gap: 20px !important; }
    .af-sim-preview { height: 312px; align-items: flex-start; }
    .af-sim-book { transform: scale(.72) rotate(1.5deg) !important; transform-origin: top center; }
    .af-sim-controls { padding: 20px !important; gap: 16px !important; }
    .af-ide { padding: 20px !important; }
  }
  .af-sim-konfig { display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 10px; padding: 10px 12px; border-radius: 12px;
    background: var(--af-purple-tint); border: 1.5px solid var(--af-ink); font-size: .86rem; line-height: 1.45; color: var(--af-ink); }
  .af-sim-konfig span { width: 100%; font-size: .78rem; font-weight: 600; color: var(--text-muted); }
  .af-sim-konfig strong { font-family: var(--font-display); font-weight: 800; }
  .af-sim-konfig a, .af-sim-hint a { font-weight: 700; color: var(--af-purple-deep); }
  .af-sim-hint { margin: 0; font-size: .82rem; line-height: 1.5; color: var(--text-body); }
  .af-sim-label { font-family: var(--font-display); font-weight: 800; font-size: .95rem; color: var(--text-heading); margin-bottom: 10px; }
  .af-sim-label small { color: var(--text-muted); font-weight: 700; font-size: inherit; }
  .af-sim-tabs { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin: 0 auto 28px; }
  .af-sim-chip { min-height: 44px; padding: 8px 16px; border-radius: 999px; border: 2px solid var(--af-ink); background: #fff; color: var(--af-ink);
    font-family: var(--font-display); font-weight: 800; font-size: .9rem; cursor: pointer; transition: transform 140ms var(--ease-pop); }
  .af-sim-chip[aria-pressed="true"] { background: var(--af-ink); color: #fff; box-shadow: 0 3px 0 var(--af-orange); }
  .af-sim-chip:disabled { opacity: .55; cursor: default; }
  .af-sim-harga { margin: 0; font-size: .86rem; line-height: 1.5; color: var(--af-ink); background: var(--af-paper); border-radius: 12px; padding: 10px 12px; }
  .af-ide { max-width: 940px; margin: 36px auto 0; background: #fff; border: 2px solid var(--af-ink); border-radius: var(--radius-lg);
    box-shadow: 0 5px 0 var(--af-ink); padding: 26px; display: grid; gap: 16px; }
  .af-ide h3 { margin: 0; font-size: 1.25rem; }
  .af-ide p { margin: 0; font-size: .9rem; line-height: 1.55; }
  .af-ide-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 20px; align-items: start; }
  @media (max-width: 760px) { .af-ide-grid { grid-template-columns: minmax(0, 1fr); } }
  .af-ide-out { aspect-ratio: 1; border: 2px solid var(--af-ink); border-radius: 16px; background: var(--af-paper); overflow: hidden;
    display: grid; place-items: center; text-align: center; padding: 16px; color: var(--text-muted); font-size: .86rem; font-weight: 600; }
  .af-ide-out img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .af-ide-out.has-img { padding: 0; }
  .af-ide-note { font-size: .78rem !important; color: var(--text-muted); }
  .af-ide-actions { display: flex; flex-wrap: wrap; gap: 10px; }
  .af-ide-actions a, .af-ide-actions button { min-height: 44px; display: inline-flex; align-items: center; gap: 8px; padding: 8px 16px; border-radius: 999px;
    border: 2px solid var(--af-ink); background: #fff; color: var(--af-ink); font-family: var(--font-display); font-weight: 800; font-size: .88rem;
    text-decoration: none; cursor: pointer; }
  @keyframes af-ide-pulse { 0%, 100% { opacity: .45; } 50% { opacity: 1; } }
  .af-ide-loading { animation: af-ide-pulse 1.4s ease-in-out infinite; }
  @media (prefers-reduced-motion: reduce) { .af-ide-loading { animation: none; } }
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
// desain: { sampul, tulisan, nama, jenis (SIM_JENIS id, default rapor), model }.
function pesanSimulator(desain, p, d) {
  const j = jenisOf(desain.jenis);
  const ch = j.id === 'clear-holder';
  const sampulKey = ch ? 'warna-pp' : 'warna-sampul';
  const sampulSheet = p && (d.raw[sampulKey] || '').trim();
  const polySheet = p && d.raw.poly;
  const lines = [];
  if (j.untuk) lines.push('- Untuk: ' + j.untuk);
  if (!p && desain.model) lines.push('- Model: ' + desain.model);
  if (!sampulSheet) lines.push('- Warna sampul' + (ch ? ' PP' : '') + ': ' + desain.sampul);
  if (!polySheet) lines.push('- Warna poly tulisan & logo: ' + desain.tulisan);
  if (desain.nama) lines.push('- Nama ' + (j.id === 'sertifikat' ? 'instansi' : 'sekolah') + ' di sampul: ' + desain.nama);
  if (!p) {
    const apa = j.id === 'rapor' ? 'rapor' : j.label.toLowerCase();
    return ['Halo Agatha Felix! Saya mau pesan ' + apa + ' custom sesuai simulator:', ...lines,
      'Jumlah: ... pcs (minimal 50 pcs per warna)', '', 'Logo saya kirim di chat ini.'].join('\n');
  }
  const pesan = window.AfCustom.pesanDraft(p, d).split('\n');
  const judul = j.id === 'rapor' ? 'Desain dari simulator rapor:' : 'Desain dari simulator (' + j.label + '):';
  // Before the closing note about the logo or sample photo; nothing to add when the sheet says it all.
  if (lines.length) pesan.splice(pesan.length - 2, 0, '', judul, ...lines);
  return pesan.join('\n');
}

// The message for an Ide Gila image: only ids picked from our lists, never typed text.
function pesanIde({ jenis, model, sampul, tulisan, tema }) {
  const j = jenisOf(jenis);
  return ['Halo Agatha Felix! Saya dapat ide desain dari simulator di website:',
    '- Produk: ' + j.label + (model ? ' (' + model + ')' : ''),
    '- Warna sampul: ' + sampul, '- Warna poly: ' + tulisan, '- Tema hiasan: ' + tema,
    '', 'Gambar idenya saya kirim di chat ini. Bisa dibuatkan yang seperti ini?'].join('\n');
}

// The Ide Gila request URL for a design, or null when the worker is not set up.
function ideUrl(base, q) {
  if (!base) return null;
  const params = new URLSearchParams({ produk: q.produk, warna: q.warna, poly: q.poly, tema: q.tema, v: String(q.v) });
  if (q.model) params.set('model', q.model);
  return base.replace(/\/$/, '') + '/ide?' + params;
}

function IdeGila({ base, jenis, model, warnaAi, polyId, sampul, tulisan }) {
  const [tema, setTema] = React.useState('minimalis');
  const [v, setV] = React.useState(1);
  const [state, setState] = React.useState({ status: 'idle' });
  const lastUrl = React.useRef(null);
  const outRef = React.useRef(null);
  React.useEffect(() => () => { if (lastUrl.current) URL.revokeObjectURL(lastUrl.current); }, []);
  const temaLabel = (SIM_TEMA.find(([id]) => id === tema) || SIM_TEMA[0])[1];
  const j = jenisOf(jenis);

  async function buat(variasi) {
    const url = ideUrl(base, { produk: jenis, model: jenis === 'clear-holder' ? '' : model, warna: warnaAi, poly: polyId, tema, v: variasi });
    setV(variasi);
    setState({ status: 'loading' });
    // Phones stack the result under the buttons: bring it into view.
    if (outRef.current && outRef.current.scrollIntoView) outRef.current.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    if (window.AFTracking && window.AFTracking.noteStep) window.AFTracking.noteStep('ide_generate', { product_id: jenis, ide_tema: tema });
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(res.status === 429 ? 'Terlalu banyak permintaan. Tunggu sebentar, lalu coba lagi.'
        : res.status === 503 ? 'Generator ide sedang penuh hari ini. Coba lagi besok, atau langsung chat kami.' : 'Gambar belum berhasil dibuat. Coba lagi.');
      const blob = await res.blob();
      if (lastUrl.current) URL.revokeObjectURL(lastUrl.current);
      lastUrl.current = URL.createObjectURL(blob);
      setState({ status: 'done', src: lastUrl.current, alt: 'Ilustrasi ide ' + j.label.toLowerCase() + ' warna ' + sampul.toLowerCase() + ', tema ' + temaLabel.toLowerCase() });
    } catch (err) {
      setState({ status: 'error', message: err && err.message && !/fetch/i.test(err.message) ? err.message : 'Tidak tersambung ke generator ide. Periksa koneksi, lalu coba lagi.' });
    }
  }

  const pesan = pesanIde({ jenis, model: jenis === 'clear-holder' ? '' : model, sampul, tulisan, tema: temaLabel });
  return (
    <div className="af-ide" aria-labelledby="af-ide-judul">
      <div>
        <h3 id="af-ide-judul"><window.AfLineIcon name="sparkle" /> Ide Gila: minta AI bikinkan konsep</h3>
        <p>Pilih tema hiasan, lalu AI menggambar konsep {j.label.toLowerCase()} dengan warna dan poly pilihanmu. Nama dan logo tidak dikirim ke AI.</p>
      </div>
      <div className="af-ide-grid">
        <div style={{ display: 'grid', gap: 14 }}>
          <div>
            <div className="af-sim-label">Tema hiasan</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {SIM_TEMA.map(([id, label]) => (
                <button key={id} type="button" className="af-sim-chip" aria-pressed={tema === id} onClick={() => setTema(id)}>{label}</button>
              ))}
            </div>
          </div>
          <div className="af-ide-actions">
            <button type="button" onClick={() => buat(1)} disabled={state.status === 'loading'} style={{ background: 'var(--af-purple)', color: '#fff' }}>
              <window.AfLineIcon name="sparkle" /> {state.status === 'loading' ? 'Menggambar…' : 'Buat ide desain'}
            </button>
            {state.status === 'done' ? (
              <button type="button" onClick={() => buat((v % 3) + 1)}>Ide lain</button>
            ) : null}
          </div>
          {state.status === 'done' ? (
            <div className="af-ide-actions">
              <a href={state.src} download={'ide-' + jenis + '-agatha-felix.jpg'}>Simpan gambar</a>
              <a href={window.waLink(pesan)} data-wa="ide" target="_blank" rel="noopener noreferrer" style={{ background: 'var(--af-wa)', boxShadow: '0 3px 0 var(--af-wa-deep)' }}>
                <window.WaGlyph2 /> Wujudkan ide ini via WA
              </a>
            </div>
          ) : null}
          <p className="af-ide-note">Gambar dari AI hanya ilustrasi ide, bukan foto produk kami. Detail akhirnya kami sesuaikan dengan yang bisa diproduksi, lalu kami kirim mockup sebelum produksi.</p>
        </div>
        <div ref={outRef} className={'af-ide-out' + (state.status === 'done' ? ' has-img' : '')} aria-live="polite">
          {state.status === 'done' ? <img src={state.src} alt={state.alt} width="1024" height="1024" />
            : state.status === 'loading' ? <span className="af-ide-loading">AI sedang menggambar ide {j.label.toLowerCase()}…<br />biasanya 5–15 detik</span>
            : state.status === 'error' ? <span role="alert">{state.message}</span>
            : <span>Ide desainmu muncul di sini.</span>}
        </div>
      </div>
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
  const [color, setColor] = React.useState(0);
  const [accent, setAccent] = React.useState(0);
  const [pp, setPp] = React.useState('biru');
  // Empty by default: a prefilled sample name used to travel into real enquiries.
  const [nama, setNama] = React.useState('');
  const [logo, setLogo] = React.useState(null);
  const started = React.useRef(false);
  const isCh = jenis === 'clear-holder';
  const j = jenisOf(jenis);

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
  const sampulNama = isCh ? ppOp.label : SIM_COLORS[shown][0];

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
  function pilihJenis(id) {
    mulai();
    setJenis(id);
  }

  const onLogo = (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    mulai();
    const reader = new FileReader();
    reader.onload = (ev) => setLogo(ev.target.result);
    reader.readAsDataURL(f);
  };

  const pesanWA = pesanSimulator({ sampul: sampulNama, tulisan, nama: nama.trim(), jenis, model: isCh ? '' : modelLabel }, dari, draft);
  const kisaran = !isCh && (jenis === 'rapor' || jenis === 'ijazah') ? C.CUSTOM_PRODUK.find((x) => x.slug === 'map-jahit').kisaran100 : null;

  const swatchStyle = (bg, isOn) => ({
    width: 44, height: 44, borderRadius: '50%', background: bg, cursor: 'pointer',
    border: '2px solid var(--af-ink)',
    boxShadow: isOn ? '0 0 0 4px var(--af-yellow)' : '0 3px 0 rgba(43,42,40,.16)',
    transform: isOn ? 'scale(1.1)' : 'none',
    transition: 'all 160ms var(--ease-pop)', padding: 0,
  });
  const ppSwatch = (op) => (op.hex ? op.hex : 'repeating-linear-gradient(45deg,#fff 0 6px,#e9eef2 6px 12px)');

  // The cover: a hardcover map (stitched or pressed) or a translucent PP clear holder.
  const coverBg = isCh ? ppSwatch(ppOp) : base;
  const lightCover = isCh && /^(bening|putih-susu|kuning|hijau-stabilo)$/.test(ppOp.id);
  const placeholderInk = lightCover ? 'rgba(43,42,40,.55)' : 'rgba(255,255,255,.75)';
  const nomor = (n) => <span aria-hidden="true">{n} · </span>;

  return (
    <section id="simulator" style={{ background: 'var(--af-yellow-tint)', position: 'relative', overflow: 'hidden' }}>
      <window.ConfettiV2 />
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', position: 'relative', zIndex: 1, padding: '72px var(--container-pad)' }}>
        <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 24px', display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', background: 'var(--af-yellow)', border: '2px solid var(--af-ink)', color: 'var(--af-ink)', fontFamily: 'var(--font-display)', fontSize: '0.8rem', fontWeight: 800, padding: '6px 16px', borderRadius: 999 }}><window.AfLineIcon name="palette" style={{ marginRight: 6 }} />SIMULATOR DESAIN</span>
          <h2 style={{ fontSize: 'var(--text-xl)' }}>Coba Desain Map Custom Sekolah atau Kantormu</h2>
          <p style={{ margin: 0, fontSize: '0.9rem' }}>Pilih produk, warna, dan poly, tulis nama, pasang logo: langsung kelihatan jadinya. Butuh inspirasi? Minta AI bikinkan ide di bawah.</p>
        </div>

        <div className="af-sim-tabs" role="group" aria-label="Produk yang didesain">
          {SIM_JENIS.map((x) => (
            <button key={x.id} type="button" className="af-sim-chip" aria-pressed={jenis === x.id} onClick={() => pilihJenis(x.id)}>{x.label}</button>
          ))}
        </div>

        <div className="af-sim-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1.1fr', gap: 40, alignItems: 'center', maxWidth: 940, margin: '0 auto' }}>
          {/* controls */}
          <div className="af-sim-controls" style={{ background: '#fff', border: '2px solid var(--af-ink)', borderRadius: 'var(--radius-lg)', boxShadow: '0 5px 0 var(--af-ink)', padding: 26, display: 'flex', flexDirection: 'column', gap: 20 }}>
            {!isCh ? (
              <div>
                <div className="af-sim-label">{nomor(1)}Model <small>· {dari ? modelLabel + ', sesuai pilihan produk' : modelLabel}</small></div>
                <div style={{ display: 'flex', gap: 8 }}>
                  {SIM_MODEL.map(([id, label]) => (
                    <button key={id} type="button" className="af-sim-chip" aria-pressed={modelShown === id} disabled={!!dari} onClick={() => { mulai(); setModel(id); }}>{label}</button>
                  ))}
                </div>
              </div>
            ) : null}
            <div>
              <div className="af-sim-label">{nomor(isCh ? 1 : 2)}Warna sampul{isCh ? ' PP' : ''} <small>· {sampulLain ? 'sesuai pilihan produk' : sampulNama}</small></div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {isCh ? ppOptions.map((op) => (
                  <button key={op.id} type="button" title={op.label} aria-label={'Warna sampul PP ' + op.label} aria-pressed={ppShown === op.id} onClick={() => pilihPp(op.id)} style={swatchStyle(ppSwatch(op), ppShown === op.id)}></button>
                )) : SIM_COLORS.map(([label, bg], i) => (
                  <button key={label} type="button" title={label} aria-label={'Warna sampul ' + label} aria-pressed={!sampulLain && shown === i} onClick={() => pilihSampul(i)} style={swatchStyle(bg, !sampulLain && shown === i)}></button>
                ))}
              </div>
            </div>
            <div>
              <div className="af-sim-label">{nomor(isCh ? 2 : 3)}Warna poly tulisan &amp; logo <small>· {polyLain ? tulisan + ', sesuai pilihan produk' : tulisan}</small></div>
              <div style={{ display: 'flex', gap: 10 }}>
                {SIM_POLY.map(([label, bg], i) => (
                  <button key={label} type="button" title={label} aria-label={'Warna poly ' + label} aria-pressed={!polyLain && tulisanIdx === i} onClick={() => pilihTulisan(i)} style={swatchStyle(bg, !polyLain && tulisanIdx === i)}></button>
                ))}
              </div>
            </div>
            <div>
              <div className="af-sim-label">{nomor(isCh ? 3 : 4)}Nama sekolah / instansi</div>
              <Input placeholder={jenis === 'sertifikat' ? 'cth: PT Maju Bersama' : 'cth: SD Ceria Nusantara'} aria-label="Nama sekolah atau instansi" value={nama} onChange={(e) => { mulai(); setNama(e.target.value); }} />
            </div>
            <div>
              <div className="af-sim-label">{nomor(isCh ? 4 : 5)}Logo (opsional)</div>
              <label
                className="af-sim-upload"
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, cursor: 'pointer',
                  border: '2px dashed var(--af-ink-3)', borderRadius: 'var(--radius-sm)', padding: '14px 16px',
                  fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-body)', background: 'var(--af-paper)',
                }}
              >
                <input type="file" accept="image/*" onChange={onLogo} />
                {logo ? '✓ Logo terpasang, klik untuk ganti' : 'Unggah logo (PNG/JPG)'}
              </label>
            </div>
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
                {isCh ? <>Mau atur ukuran dan isi lembarnya? Buka <a href="#custom-clear-holder-poly">Clear Holder Poly</a>: pilihannya ikut terkirim bersama desain ini.</>
                  : <>Sudah tahu spesifikasinya? Atur <a href="#custom-map-jahit">Map Jahit</a> atau <a href="#custom-map-press">Map Press</a> dulu: jumlah dan spesifikasinya ikut terkirim bersama desain ini.</>}
              </p>
            )}
            <Button color="wa" size="lg" data-wa="simulator" {...window.waPribadi(pesanWA)} target="_blank" rel="noopener noreferrer">
              <window.WaGlyph2 /> Pesan Desain Ini via WA
            </Button>
          </div>

          {/* live mockup. Masked for Clarity: it shows the typed school name and the uploaded logo. */}
          <div className="af-sim-preview" data-clarity-mask="true" style={{ display: 'flex', justifyContent: 'center' }}>
            <div
              className="af-sim-book"
              role="img"
              aria-label={'Pratinjau ' + j.label.toLowerCase() + ' warna ' + sampulNama.toLowerCase() + ' dengan poly ' + tulisan.toLowerCase()}
              style={{
                width: 300, height: 410, background: coverBg, border: '2px solid var(--af-ink)',
                borderRadius: isCh ? '10px 14px 14px 10px' : '14px 22px 22px 14px', boxShadow: '0 8px 0 var(--af-ink)',
                position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center',
                justifyContent: 'center', gap: 16, padding: 28, boxSizing: 'border-box', overflow: 'hidden',
                transform: 'rotate(1.5deg)', transition: 'background 300ms ease', opacity: isCh && ppOp.id === 'bening' ? 0.95 : 1,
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
                  {/* spine */}
                  <div aria-hidden="true" style={{ position: 'absolute', left: 10, top: 10, bottom: 10, width: 5, borderRadius: 4, background: deep, transition: 'background 300ms ease' }}></div>
                  {/* stitched edge (jahit) or pressed frame (press) */}
                  <div aria-hidden="true" style={{ position: 'absolute', inset: modelShown === 'jahit' ? 12 : 18, left: modelShown === 'jahit' ? 24 : 30, borderRadius: 12,
                    border: modelShown === 'jahit' ? '2px dashed rgba(255,255,255,.55)' : '1.5px solid ' + accentColor, opacity: modelShown === 'jahit' ? 1 : 0.55 }}></div>
                </>
              )}
              <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
                {logo ? (
                  <img src={logo} alt="Logo" style={{ width: 84, height: 84, objectFit: 'contain', background: '#fff', borderRadius: 14, border: '2px solid var(--af-ink)', padding: 8, boxSizing: 'border-box' }} />
                ) : (
                  <div style={{ width: 84, height: 84, borderRadius: 14, border: '2px dashed ' + placeholderInk, display: 'flex', alignItems: 'center', justifyContent: 'center', color: placeholderInk, fontSize: 11, fontWeight: 700, textAlign: 'center', padding: 6, boxSizing: 'border-box' }}>LOGO</div>
                )}
                {j.judul ? (
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 26, color: accentColor, lineHeight: 1.1, transition: 'color 300ms ease' }}>{j.judul}</div>
                    <div style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 11, color: accentColor, letterSpacing: '0.12em', marginTop: 4, transition: 'color 300ms ease' }}>{j.sub}</div>
                  </div>
                ) : null}
                <div style={{ width: 130, height: 2, background: accentColor, opacity: .7, transition: 'background 300ms ease' }}></div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 16, color: accentColor, textAlign: 'center', lineHeight: 1.3, transition: 'color 300ms ease', minHeight: 42, maxWidth: 220 }}>{nama || (jenis === 'sertifikat' ? 'Nama Instansimu' : 'Nama Sekolahmu')}</div>
              </div>
              <div style={{ position: 'absolute', bottom: 16, fontSize: 9, fontWeight: 700, color: accentColor, opacity: .75, letterSpacing: '0.1em' }}>DIPRODUKSI OLEH AGATHA FELIX</div>
            </div>
          </div>
        </div>

        {window.AF_IDE ? (
          <IdeGila base={window.AF_IDE} jenis={jenis} model={modelShown} sampul={sampulNama} tulisan={tulisan}
            warnaAi={isCh ? (AI_PP[ppOp.id] || ppOp.id) : SIM_COLOR_AI[shown]} polyId={SIM_POLY[tulisanIdx][2]} />
        ) : null}
      </div>
      <window.Wave fill="var(--af-paper)" />
    </section>
  );
}

Object.assign(window, { SimulatorRapor, AfSimulator: { pesanSimulator, pesanIde, ideUrl, SIM_TEMA, SIM_COLOR_AI, SIM_JENIS } });
