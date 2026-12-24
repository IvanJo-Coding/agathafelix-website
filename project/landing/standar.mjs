// Only editorial copy lives here. Sizes, colour choices, photos per type and public
// starting prices are read from the same catalogue used by the React sheets.
const copy = {
  'clear-holder': {
    title: 'Clear Holder A4, Folio, A3 dan A5',
    photo: 'clear-holder', alt: 'Clear Holder Agatha Felix dengan sampul kuning, hijau, biru dan abu-abu',
    description: 'Bandingkan ukuran dan harga clear holder A4, Folio, A3 dan A5. Pilih jumlah kantong bening untuk rapor, laporan kantor atau portofolio gambar.',
    intro: 'Simpan satu halaman per kantong bening agar laporan bisa dibaca seperti buku tanpa melubangi kertas. Clear holder F4 (Folio) dan A4 untuk dokumen kantor, A3 untuk gambar, A5 untuk catatan.',
    heading: 'Berapa kantong yang Anda butuhkan?',
    advice: 'Hitung halaman yang perlu terlihat saat buku dibuka. Untuk 25 halaman yang masing-masing perlu satu kantong, pilih isi 40. Pilihan 20, 40 dan 60 lembar tersedia untuk A4, A3 dan A5. Tanyakan pilihan isi Folio saat memesan.',
    related: '/clear-holder-custom/', link: 'Lihat Clear Holder custom dengan logo sekolah atau kantor',
  },
  'business-file': {
    title: 'Map Business File A4 dan Folio',
    photo: 'clear-holder-spread', alt: 'Deretan Business File dengan label panjang di punggung map',
    description: 'Pilih business file A4 atau Folio untuk arsip kantor. Lihat ukuran, ketebalan bahan PP, pilihan warna dan harga mulai per lusin.',
    intro: 'Map business file adalah map plastik dengan label panjang di punggung, untuk laporan, proposal, dan lamaran kerja. Ada juga yang menyebutnya map snelhecter. Selipkan nama proyek di labelnya. Saat berkas berjajar di rak, Anda bisa menemukan proyek yang dicari tanpa menarik map satu per satu.',
    heading: 'Kapan perlu ukuran Folio?',
    advice: 'Ambil lembar terpanjang dari berkas Anda dan ukur dari tepi atas sampai bawah. Untuk kontrak F4 yang disimpan bersama surat A4, pilih Folio agar ujung kertas panjang tidak terlipat. Jika semua lembar A4, kedua tipe memakai PP setebal 0,18 mm.',
    related: '/clear-holder/', link: 'Perlu kantong untuk setiap lembar? Lihat Clear Holder',
  },
  'map-kancing': {
    title: 'Map Plastik Kancing A4 dan F4',
    photo: 'business-file', alt: 'Map amplop bening dengan kancing jepret dalam lima warna',
    description: 'Bandingkan map plastik kancing tipis dan tebal untuk dokumen A4 dan F4. Lihat ukuran Folio, warna transparan dan harga mulai per lusin.',
    intro: 'Map kancing berbentuk amplop dan muat lembar A4 maupun F4. Masukkan berkas, tutup kancing jepretnya, lalu bawa ke sekolah atau kantor.',
    heading: 'Pilih tipis atau tebal?',
    advice: 'Kedua tipe berukuran sama. Untuk membagikan materi seminar, tipe tipis 0,12 mm lebih ringan. Untuk berkas yang sering dibawa pulang pergi, pilih bahan 0,18 mm. Bedakan warna per kelas atau divisi agar berkas mudah dipilah.',
    related: '/map-l/', link: 'Bandingkan dengan Map L tanpa kancing',
  },
  'clear-sleeves': {
    title: 'Map L Plastik Bening A4 dan Folio',
    photo: 'map-l', alt: 'Map L transparan warna merah, biru, hijau dan kuning',
    description: 'Cek ukuran map L plastik bening A4 dan Folio untuk sertifikat, tugas atau lampiran rapor. Lihat harga per lusin dan tanyakan stok.',
    intro: 'Bukaan berbentuk L memudahkan Anda menyelipkan dan mengambil lembar kerja. Karena map bening, judul dokumen tetap terbaca dari luar.',
    heading: 'Map L atau map berkancing?',
    advice: 'Pilih Map L untuk berkas yang sering dikeluarkan di meja kerja. Pakai A4 untuk lampiran rapor dan Folio untuk lembar F4. Kalau map sering dibawa dalam tas bersama barang lain, kancing jepret membantu menahan isinya.',
    related: '/map-kancing/', link: 'Lihat Map Kancing tipis dan tebal',
  },
  'zipper-bag': {
    title: 'Zipper Bag: Map Resleting F4 dan A5',
    photo: 'zipper-jaring-trio', alt: 'Tiga zipper bag jaring beresleting biru, hijau dan kuning',
    description: 'Bandingkan map resleting (zipper bag) polos, jaring, bertali dan model name card. Cek ukuran F4 atau A5, warna dan harga mulai per pcs.',
    intro: 'Map zipper untuk membawa berkas dan alat tulis dalam satu tas beresleting. Pilih model jaring untuk melihat isi sekilas atau model name card untuk menandai pemiliknya.',
    heading: 'Apa saja yang akan dibawa?',
    advice: 'Untuk paket pelatihan berisi lembar F4 dan buku tulis, lihat tipe bertali F4. Untuk pensil dan buku catatan kecil, pertimbangkan A5. Bila paket berisi banyak lembar, ukur juga tinggi tumpukannya sebelum memilih tipe.',
    related: '/produk-custom/#custom-zipper-bag-print', link: 'Lihat Zipper Bag cetak logo untuk acara',
  },
};

// The unit describes the price, not a minimum or maximum order quantity.
export function startingOffer([price, unit], url, site) {
  if (!(price > 0) || !['pcs', 'lusin'].includes(unit)) throw new Error('Invalid starting price: ' + url);
  return {
    '@type': 'Offer', url, name: 'Harga mulai per ' + unit,
    priceCurrency: 'IDR', price, seller: { '@id': site.domain + '/#organization' },
    priceSpecification: {
      '@type': 'UnitPriceSpecification', price, priceCurrency: 'IDR',
      referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitText: unit, unitCode: unit === 'lusin' ? 'DZN' : 'C62' },
    },
  };
}

export const productCss = `
main .wrap:has(.stock){max-width:1000px}
.stock-top{display:grid;grid-template-columns: 42% 1fr;align-items:center;gap:clamp(24px,4vw,56px)}
.stock-top img{width:100%;height:auto;display:block;border-radius:22px;border:2px solid var(--ink);box-shadow:0 5px var(--ink)}
.stock-top .from{font:800 25px/1.3 var(--fd);color:var(--orange-deep);margin:16px 0}
.stock .compare{display:inline-block;border-radius:999px;background:var(--orange-deep);color:white;text-decoration:none;padding:12px 22px;font:800 18px/1.25 var(--fd);border:2px solid var(--ink);box-shadow:0 3px var(--ink)}
.stock h2{margin:38px 0 12px}
.stock .choice{scroll-margin-top:12px;display:grid;grid-template-columns:116px minmax(0,1fr) auto;align-items:center;gap:20px;border-top:1px solid var(--line);padding:20px 0}
.stock .choice[aria-current]{background:var(--orange-tint);outline:2px solid var(--orange-deep);border-radius:16px;padding:16px}
.stock .choice img{display:block;width:100%;height:auto;border-radius:12px;border:1px solid var(--line)}
.stock .choice p{font-size:15px;margin:4px 0;line-height:1.5}
.stock .choice h3{font-size:22px}
.stock .cost{color:var(--ink);font-weight:800;font-variant-numeric:tabular-nums;text-align:center}
.stock .cost .btn-wa{display:flex;margin-top:8px;padding:9px 16px;font-size:16px}
.stock .advice{border-top:2px solid var(--ink);padding-bottom:28px}
.stock .advice p{max-width:46em}
@media(max-width:720px){
  .stock-top{grid-template-columns:1fr;gap:18px}
  .stock-top img{height:clamp(174px,56vw,280px);object-fit:cover}
  .stock-top .lead{font-size:16px;margin-top:8px}
  .stock-top .from{font-size:22px;margin:10px 0}
  .stock .choice{grid-template-columns:80px minmax(0,1fr);align-items:start;gap:12px}
  .stock .cost{grid-column:1/-1;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;font-size:15px}
  .stock .cost .btn-wa{margin:0}
  .stock .choice h3{font-size:19px}
  .stock .choice p{font-size:14px}
}
`;

export async function standardPage(fam, win, { site, esc, blogImage, waButton }) {
  const content = copy[fam.slug];
  const cover = await blogImage('/assets/products/' + content.photo, content.alt, { cover: true, sizes: '(max-width:720px) 100vw, 403px' });
  const canonical = fam.page;
  const url = site.domain + canonical;
  const money = (price, unit) => 'Rp' + price.toLocaleString('id-ID') + '/' + unit;
  const from = win.AfStandar.mulaiDari(fam);
  const rows = [];
  const variants = [];
  for (const v of fam.variants) {
    const price = win.HARGA_STANDAR.mulai[v.slug];
    const name = fam.name + ' ' + v.label;
    const variantUrl = url + '?tipe=' + v.slug;
    const specs = v.specs.map(([key, value]) => '<p><strong>' + esc(key) + '</strong> ' + esc(value) + '</p>').join('');
    const colours = v.colours.map((c) => c.name);
    const chat = waButton('Halo Agatha Felix, saya ingin memesan ' + name + '. Boleh minta info stok warna dan harga sesuai jumlah pesanan?', 'Tanya ' + esc(v.label), 'standar-' + v.slug);
    rows.push(`<section class="choice" data-tipe="${v.slug}" aria-labelledby="${v.slug}">
<a href="${v.card}"><img src="${v.thumb}" width="540" height="540" alt="Perbesar foto ${esc(name)}" loading="lazy"></a>
<div><h3 id="${v.slug}">${esc(v.title)}</h3>${specs}
${colours.length ? '<p><strong>Warna</strong> ' + esc(colours.join(', ')) + '</p>' : ''}
<p><a href="/produk-standar/#${v.slug}">Lihat detail ${esc(name)}</a></p></div>
<div class="cost">Mulai ${money(...price)}${chat}</div></section>`);
    variants.push({
      '@type': 'Product', name, sku: v.slug, url: variantUrl,
      image: [site.domain + v.card, site.domain + v.detail], description: v.title + '. ' + fam.desc,
      size: v.specs.find(([key]) => key === 'Ukuran')[1],
      model: v.title, additionalProperty: v.specs.map(([name, value]) => ({ '@type': 'PropertyValue', name, value })),
      offers: startingOffer(price, variantUrl, site),
    });
  }
  const group = {
    '@context': 'https://schema.org', '@type': 'ProductGroup', productGroupID: fam.slug,
    name: fam.name, ...(fam.alias ? { alternateName: fam.alias } : {}), description: content.description, url, image: site.domain + cover.url,
    brand: { '@type': 'Brand', name: site.brand }, manufacturer: { '@id': site.domain + '/#organization' },
    variesBy: fam.slug === 'map-kancing' ? ['https://schema.org/model'] : ['https://schema.org/size'],
    hasVariant: variants,
  };
  const body = `<article class="stock">
<nav class="crumb" aria-label="Lokasi"><a href="/">Beranda</a> › <a href="/produk-standar/">Produk Standar</a> › ${esc(fam.name)}</nav>
<div class="stock-top">${cover.img}<div><h1>${esc(content.title)}</h1><p class="lead">${esc(content.intro)}</p>
<p class="from">Mulai ${money(from.harga, from.satuan)}</p>
<a class="compare" href="#tipe">Bandingkan ${variants.length} tipe</a></div></div>
<h2 id="tipe">Ukuran dan harga ${esc(fam.name)}</h2>
<p>${from.satuan === 'lusin' ? 'Satu lusin berisi 12 pcs. ' : ''}Harga akhir mengikuti tipe dan jumlah pesanan. Tanyakan stok warna lewat WhatsApp.</p>
${rows.join('\n')}
<section class="advice"><h2>${esc(content.heading)}</h2><p>${esc(content.advice)}</p><p><a href="${content.related}">${esc(content.link)}</a></p>
<p><a href="/blog/jenis-map-plastik-dan-ukurannya/">Panduan jenis dan ukuran map plastik</a></p></section></article>
<script>
  // Only select a known row. The full comparison works without JavaScript.
  const requestedType = new URLSearchParams(location.search).get('tipe');
  for (const row of document.querySelectorAll('[data-tipe]')) {
    if (row.dataset.tipe === requestedType) {
      row.setAttribute('aria-current', 'true');
      if (!location.hash) row.scrollIntoView({block:'center'});
    }
  }
</script>`;
  return { canonical, title: content.title + ' | ' + site.brand, description: content.description, ogImage: cover.url, group, body };
}
