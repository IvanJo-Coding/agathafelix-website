// =============================================================================
//  BLOG — artikel di agatha-felix.com/blog/
// -----------------------------------------------------------------------------
//  Setiap artikel: fakta dari pabrik sendiri (spesifikasi sama dengan halaman
//  produk) dan foto asli hasil produksi. Jangan menambah artikel tipis atau
//  massal: Google menurunkan situs yang menerbitkan banyak halaman generik.
//
//  Cara menambah artikel:
//  - slug: alamat /blog/<slug>/ (huruf kecil, tanda hubung).
//  - title: <title> (≤ 65 karakter), h1: judul di halaman.
//  - description: ≤ 155 karakter.
//  - published / updated: 'YYYY-MM-DD'. Ganti updated setiap isi diubah.
//  - image: foto utama (dipakai di daftar blog dan schema).
//  - body(ctx): HTML artikel. Bantuan yang tersedia:
//    ctx.img(base, alt, keterangan)  foto responsif (base tanpa -800.webp);
//                                    keterangan menambah info, jangan salin alt
//    ctx.gallery([[base, alt, keterangan], ...])  3 foto berdampingan di desktop
//    ctx.jenisGrid()     kartu berfoto untuk setiap produk standar (dari katalog)
//    ctx.katalogTable()  tabel ukuran + harga mulai (dari katalog)
//    ctx.ask(pertanyaan, pesan, label)  kotak ajakan WhatsApp di tengah artikel
//    ctx.wa(pesan, label)  tombol WhatsApp
//    Bungkus tabel buatan sendiri dengan <div class="tbl">…</div>.
//  Harga: hanya "harga mulai" lewat katalogTable(), jangan daftar harga lengkap.
// =============================================================================

export const POSTS = [
  {
    slug: 'contoh-sampul-raport-sd-smp-sma',
    title: 'Contoh Sampul Raport SD, SMP, dan SMA (Foto Asli) | Agatha Felix',
    h1: 'Contoh Sampul Raport SD, SMP, dan SMA dari Pabrik Kami',
    description:
      'Foto asli sampul raport dan map raport SD, SMP, SMA buatan pabrik kami: model jahit dan press, warna, logo poly emas, dan yang perlu disiapkan sekolah.',
    published: '2026-12-01',
    updated: '2026-12-17',
    image: '/raporsekolah/img/jahit-red',
    imageAlt: 'Sampul raport SMA jahit maroon SMAK 1 Penabur Jakarta',
    body: (c) => `
<p class="lead">Lihat sampul hijau tua berlogo emas untuk SDI Al Masnuniyah, lalu bandingkan tepi jahit dan press pada pesanan SMP. Semua contoh ini kami buat di pabrik Agatha Felix, Bekasi Timur.</p>
<nav class="ask-inline" aria-label="Contoh berdasarkan jenjang"><a href="#sd">Contoh SD</a><a href="#smp">Contoh SMP</a><a href="#sma">Contoh SMA</a><a href="/raporsekolah/">Pesan sampul sekolah</a></nav>
${c.img('/raporsekolah/img/collection', 'Sampul raport dan map ijazah custom SMAK Penabur, SPH Lippo Cikarang, SMAK 1 Penabur Jakarta', 'Sebagian pesanan sekolah: SMAK Penabur, SPH Lippo Cikarang, SMAK 1 Penabur Jakarta')}

<p>Sampul raport (ada juga yang menyebutnya map rapor atau cover rapor) adalah map tebal berlogo sekolah yang menyimpan lembar rapor siswa selama beberapa tahun.</p>

<h2 id="sd">Contoh sampul raport SD</h2>
${c.img('/raporsekolah/img/almasnuniyah', 'Sampul raport SD hijau tua hot print emas SDI Al Masnuniyah', 'SDI Al Masnuniyah · hijau tua · logo hot print emas')}
<p>Untuk SDI Al Masnuniyah kami membuat sampul raport warna hijau tua dengan logo sekolah di-<em>hot print</em> (poly) emas. Warna sampul bebas mengikuti warna identitas sekolah. Untuk SD, nama sekolah dan logo yang besar dan jelas di bagian depan membantu orang tua mengenali rapor anaknya.</p>

<h2 id="smp">Contoh sampul raport dan map raport SMP</h2>
${c.gallery([
  ['/assets/portfolio/rapor-penabur-jahit-1', 'Sampul rapor jahit custom untuk SMPK Penabur Bintaro Jaya', 'SMPK Penabur Bintaro Jaya · jahit'],
  ['/assets/portfolio/rapor-press-bekasi', 'Map press custom untuk SMP Negeri 5 Kota Bekasi', 'SMP Negeri 5 Kota Bekasi · press'],
  ['/assets/portfolio/rapor-press-evergreen', 'Map press foil emas custom untuk SMP Evergreen Education', 'SMP Evergreen Education · press, foil emas'],
  ['/assets/portfolio/rapor-penabur-cordura', 'Map cordura custom untuk SMPK Penabur Kota Modern', 'SMPK Penabur Kota Modern · cordura'],
])}
<p>Di SMP, sampul raport sering disebut map raport SMP. Siswa memakainya tiga tahun, dari kelas 7 sampai kelas 9, jadi bahan dan jahitannya perlu kuat. Empat contoh di atas semuanya pesanan SMP.</p>
<p>SMPK Penabur Bintaro Jaya memakai model <strong>jahit</strong>. Tepi sampulnya dijahit sehingga kokoh dipakai bertahun-tahun, dan warna benangnya bisa dipilih. SMP Negeri 5 Kota Bekasi memilih model <strong>press</strong> yang tanpa jahitan, jadi tampilannya lebih polos dan resmi. SMP Evergreen Education juga memakai model press, dengan logo foil emas. Untuk SMPK Penabur Kota Modern kami memakai bahan cordura yang bertekstur kain.</p>

<h2 id="sma">Contoh sampul raport SMA</h2>
${c.gallery([
  ['/raporsekolah/img/jahit-red', 'Sampul raport SMA jahit maroon SMAK 1 Penabur Jakarta', 'SMAK 1 Penabur Jakarta · jahit maroon'],
  ['/raporsekolah/img/jahit-navy', 'Sampul rapor jahit navy SMAK 5 Penabur Jakarta dengan sudut logam', 'SMAK 5 Penabur Jakarta · jahit navy, sudut logam'],
  ['/raporsekolah/img/press-hero', 'Sampul rapor press navy SMAK Penabur Kota Tangerang, hot print emas', 'SMAK Penabur Kota Tangerang · press navy'],
])}
<p>SMAK 1 Penabur Jakarta memilih model jahit warna maroon. SMAK 5 Penabur Jakarta juga jahit, warna navy, ditambah sudut logam (siku besi) supaya ujung sampul tidak cepat rusak. SMAK Penabur Kota Tangerang memakai model press warna navy dengan logo hot print emas.</p>

<h2>Jahit atau press: mana yang cocok?</h2>
<div class="tbl"><table>
<thead><tr><th></th><th>Rapor jahit</th><th>Rapor press</th></tr></thead>
<tbody>
<tr><th>Tampilan</th><td>Tepi dijahit, warna benang bisa dipilih</td><td>Tanpa jahitan, polos dan resmi</td></tr>
<tr><th>Bahan sampul</th><td>Bertekstur urat atau pasir</td><td>Bertekstur urat atau pasir, atau linen tekstur pasir (khusus press)</td></tr>
<tr><th>Logo</th><td>Poly (hot print) emas, silver, atau biru tua</td><td>Poly (hot print) emas atau silver, cocok untuk logo Garuda</td></tr>
<tr><th>Paling sering untuk</th><td>Sampul raport, paling banyak dipesan</td><td>Map ijazah dan sekolah yang ingin tampilan resmi</td></tr>
</tbody>
</table></div>
${c.ask('Masih ragu jahit atau press? Kirim foto sampul raport yang sekarang dipakai sekolah, kami cocokkan model, bahan, dan logonya.', 'Halo Agatha Felix, saya mau kirim foto sampul raport sekolah kami untuk dicocokkan modelnya.', 'Kirim foto contoh')}

<h2>Yang perlu disiapkan sekolah sebelum memesan</h2>
<ul>
<li><strong>Ukuran</strong>: A4 atau F4/Folio, mengikuti kertas rapor yang dicetak sekolah (Kurikulum Merdeka maupun K13).</li>
<li><strong>Jumlah lembar</strong>: isi dalam berupa plastik mika atau PP bening, 20–120 lembar atau sesuai jumlah lembar rapor. Di atas 100 lembar kami sarankan ring binder.</li>
<li><strong>Logo</strong>: file logo resolusi tinggi (JPG, PNG, PDF, atau CDR) dan warna yang diinginkan.</li>
<li><strong>Warna sampul</strong>: bebas mengikuti warna sekolah. Setiap warna minimal 50 pcs, jadi hitung kebutuhan per jenjang atau per warna.</li>
<li><strong>Tambahan</strong> (opsional): siku besi emas atau silver, jendela nama, dan kantong dalam.</li>
<li><strong>Waktu</strong>: produksi 5–14 hari kerja setelah desain disetujui dan DP masuk, jadi pesan jauh sebelum hari pembagian rapor.</li>
</ul>
<p>Desain dan mockup sampul kami buatkan gratis. Produksi baru jalan setelah sekolah menyetujui tampilannya.</p>

<h2>Rapor dan ijazah bisa seragam</h2>
${c.img('/raporsekolah/img/stack-alazhar', 'Map ijazah custom Al-Azhar Kelapa Gading lima pilihan warna', 'Al-Azhar Kelapa Gading · map ijazah, lima warna')}
<p>Map ijazah bisa dibuat dengan model, bahan, dan logo yang sama dengan sampul raport. Map ijazah Al-Azhar Kelapa Gading di atas dibuat dalam lima pilihan warna. Kalau desain rapor sudah disetujui, desain itu tinggal dipakai lagi untuk ijazah.</p>

<div class="cta">
<p>Contoh model lain ada di halaman <a href="/raporsekolah/">sampul raport &amp; map ijazah custom</a>. Kalau sekolah Anda sudah punya sampul lama, kirim fotonya lewat WhatsApp dan kami bantu buatkan yang serupa.</p>
${c.wa('Halo Agatha Felix, saya lihat contoh sampul raport di blog. Saya mau tanya untuk sekolah kami.', 'Tanya sampul raport di WhatsApp')}
</div>
`,
  },
  {
    slug: 'jenis-map-plastik-dan-ukurannya',
    title: 'Jenis-Jenis Map Plastik dan Ukurannya (A4, Folio, A3, A5)',
    h1: 'Jenis-Jenis Map Plastik dan Ukurannya: Panduan Memilih',
    description:
      'Kenali jenis map plastik (clear holder, map kancing, business file, map L, zipper bag, dan lainnya), ukuran A4, Folio, A3, A5, dan harga mulainya.',
    published: '2026-12-01',
    updated: '2026-12-17',
    image: '/assets/products/clear-holder-spread',
    imageAlt: 'Map plastik Agatha Felix aneka warna',
    body: (c) => `
<p class="lead">Map plastik ada banyak jenisnya, dan namanya sering berbeda-beda di tiap toko. Sebagai pabrik map plastik di Bekasi Timur, kami rangkum jenis-jenis yang paling sering dipakai kantor dan sekolah, ukurannya, dan kegunaannya, supaya Anda tidak salah beli.</p>
${c.img('/assets/products/clear-holder-spread', 'Map plastik Agatha Felix aneka warna', 'Map plastik aneka warna dari pabrik kami di Bekasi Timur')}

<h2>Bahan map plastik</h2>
<p>Hampir semua map plastik dibuat dari polypropylene (PP). Bahan ini ringan, lentur, dan anti air, jadi dokumen tetap aman kalau kehujanan atau ketumpahan minum. Bedanya ada di ketebalan. Map tipis (0,12 mm atau 120 mikron) cocok untuk pemakaian sehari-hari yang ringan, sedangkan map tebal (0,18 mm atau 180 mikron) lebih kaku dan tahan lama. Untuk dokumen penting seperti sertifikat dan akta, ada juga map dari kulit sintetis.</p>

<h2>Ukuran map: ikuti ukuran kertasnya</h2>
<p>Ukuran map plastik mengikuti kertas yang akan disimpan, dan map selalu sedikit lebih besar dari kertasnya:</p>
<ul>
<li><strong>A4</strong>: untuk kertas A4 (21 × 29,7 cm), ukuran surat dan dokumen kantor pada umumnya.</li>
<li><strong>Folio / F4</strong>: untuk kertas F4 yang lebih panjang dari A4. Map Folio juga muat kertas A4, jadi paling aman kalau dokumen Anda campuran.</li>
<li><strong>A3</strong>: untuk gambar, poster, atau dokumen besar.</li>
<li><strong>A5</strong>: setengah A4, untuk catatan, kartu, dan alat tulis kecil.</li>
</ul>

<h2>Jenis-jenis map plastik</h2>
<p>Kami memproduksi sepuluh jenis map. Clear holder berbentuk buku berisi kantong bening. Map kancing dan map tali berbentuk amplop. Business file punya label di punggung, map L terbuka di dua sisi, sedangkan zipper bag dan carry file berbentuk tas.</p>
${c.jenisGrid()}

<h2>Ringkasan ukuran dan harga mulai</h2>
<p>Harga di tabel adalah harga termurah tiap jenis. Harga untuk jumlah, ukuran, dan warna tertentu kami kirim lewat WhatsApp.</p>
${c.katalogTable()}
${c.ask('Butuh harga untuk jumlah, ukuran, atau warna tertentu? Kami hitungkan langsung dari pabrik.', 'Halo Agatha Felix, saya baca artikel jenis map plastik di blog. Saya mau tanya harga untuk jumlah tertentu.', 'Tanya harga')}

<h2>Satuan, lusin, atau grosir?</h2>
<p>Map kancing, map tali, business file, dan map L kami jual per lusin (12 pcs), karena biasanya dibeli banyak sekaligus. Clear holder, zipper bag, carry file, dan dokumen keeper executive dijual per pcs. Makin banyak yang dibeli, makin murah harga per pcs-nya.</p>

<h2>Pilih map sesuai kebutuhan</h2>
<ul>
<li><strong>Arsip banyak lembar</strong>: clear holder 40–60 lembar, atau expanding file untuk arsip per kategori.</li>
<li><strong>Kirim atau bawa dokumen</strong>: map kancing, map tali, atau carry file.</li>
<li><strong>Proposal dan lamaran</strong>: business file atau clear holder.</li>
<li><strong>Anak sekolah</strong>: zipper bag dan map L.</li>
<li><strong>Dokumen penting</strong>: dokumen keeper executive (kulit sintetis beresleting).</li>
</ul>
<p>Butuh map dengan logo sekolah atau perusahaan? Clear holder, business file, dan zipper bag bisa dicetak logo mulai 50 pcs. Lihat <a href="/clear-holder-custom/">clear holder custom logo</a> dan <a href="/produk-custom/">map custom logo</a> lainnya.</p>

<div class="cta">
<p>Semua map di atas kami produksi sendiri. Anda bisa beli satuan, lusinan, atau grosir, dan kami kirim ke seluruh Indonesia. Foto dan detail tiap map ada di <a href="/produk-standar/">katalog map plastik</a>.</p>
${c.wa('Halo Agatha Felix, saya baca artikel jenis map plastik di blog. Saya mau tanya harga map.', 'Tanya harga map di WhatsApp')}
</div>
`,
  },
];
