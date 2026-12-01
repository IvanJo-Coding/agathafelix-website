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
//  - body(ctx): HTML artikel. ctx.img(base, alt) menyisipkan foto responsif
//    (base tanpa akhiran -800.webp); ctx.katalogTable() menyisipkan tabel ukuran
//    dan harga mulai dari katalog produk standar (selalu sama dengan halaman
//    produk). ctx.wa(pesan, label) membuat tombol WhatsApp.
//  Harga: hanya "harga mulai" lewat katalogTable(), jangan daftar harga lengkap.
// =============================================================================

export const POSTS = [
  {
    slug: 'contoh-sampul-raport-sd-smp-sma',
    title: 'Contoh Sampul Raport SD, SMP, dan SMA (Foto Asli) | Agatha Felix',
    h1: 'Contoh Sampul Raport SD, SMP, dan SMA dari Pabrik Kami',
    description:
      'Foto asli sampul raport SD, SMP, dan SMA buatan pabrik kami: model jahit dan press, warna, logo poly emas, plus spesifikasi yang perlu disiapkan sekolah.',
    published: '2026-12-01',
    updated: '2026-12-01',
    image: '/raporsekolah/img/jahit-red',
    imageAlt: 'Sampul raport SMA jahit maroon SMAK 1 Penabur Jakarta',
    body: (c) => `
<p class="lead">Menjelang pembagian rapor, banyak sekolah mencari contoh sampul raport sebelum memesan. Di halaman ini kami kumpulkan foto asli sampul raport yang kami produksi untuk sekolah SD, SMP, dan SMA, lengkap dengan model, bahan, dan teknik logonya. Semua foto adalah hasil produksi pabrik kami di Bekasi Timur, bukan gambar ilustrasi.</p>

<p>Sampul raport sering juga disebut <strong>map rapor</strong>, <strong>map raport</strong>, <strong>cover rapor</strong>, atau <strong>sampul rapot</strong>. Isinya sama: map tebal berlogo sekolah yang menyimpan lembar rapor siswa selama beberapa tahun.</p>

<h2>Contoh sampul raport SD</h2>
${c.img('/raporsekolah/img/almasnuniyah', 'Sampul raport SD hijau tua hot print emas SDI Al Masnuniyah')}
<p>Untuk SDI Al Masnuniyah kami membuat sampul raport warna hijau tua dengan logo sekolah di-<em>hot print</em> (poly) emas. Warna sampul bebas mengikuti warna identitas sekolah. Untuk SD, nama sekolah dan logo yang besar dan jelas di bagian depan membantu orang tua mengenali rapor anaknya.</p>

<h2>Contoh sampul raport SMP</h2>
${c.img('/assets/portfolio/rapor-penabur-jahit-1', 'Sampul rapor jahit custom untuk SMPK Penabur Bintaro Jaya')}
<p><strong>SMPK Penabur Bintaro Jaya</strong> memakai model <strong>jahit</strong>: tepi sampul dijahit sehingga kokoh dipakai bertahun-tahun. Warna benang jahitan bisa dipilih.</p>
${c.img('/assets/portfolio/rapor-press-bekasi', 'Map press custom untuk SMP Negeri 5 Kota Bekasi')}
<p><strong>SMP Negeri 5 Kota Bekasi</strong> memilih model <strong>press</strong>, tanpa jahitan, dengan tampilan lebih polos dan resmi. Model press juga dipakai <strong>SMP Evergreen Education</strong> dengan logo foil emas.</p>
${c.img('/assets/portfolio/rapor-penabur-cordura', 'Map cordura custom untuk SMPK Penabur Kota Modern')}
<p>Untuk <strong>SMPK Penabur Kota Modern</strong> kami memakai bahan <strong>cordura</strong> dengan tekstur kain yang khas.</p>

<h2>Contoh sampul raport SMA</h2>
${c.img('/raporsekolah/img/jahit-red', 'Sampul raport SMA jahit maroon SMAK 1 Penabur Jakarta')}
<p><strong>SMAK 1 Penabur Jakarta</strong>: model jahit warna maroon.</p>
${c.img('/raporsekolah/img/jahit-navy', 'Sampul rapor jahit navy SMAK 5 Penabur Jakarta dengan sudut logam')}
<p><strong>SMAK 5 Penabur Jakarta</strong>: model jahit warna navy dengan <strong>sudut logam</strong> (siku besi) yang melindungi ujung sampul.</p>
${c.img('/raporsekolah/img/press-hero', 'Sampul rapor press navy SMAK Penabur Kota Tangerang, hot print emas')}
<p><strong>SMAK Penabur Kota Tangerang</strong>: model press warna navy dengan logo hot print emas, kesan resmi tanpa jahitan.</p>

<h2>Jahit atau press: mana yang cocok?</h2>
<table>
<thead><tr><th></th><th>Rapor jahit</th><th>Rapor press</th></tr></thead>
<tbody>
<tr><th>Tampilan</th><td>Tepi dijahit, warna benang bisa dipilih</td><td>Tanpa jahitan, polos dan resmi</td></tr>
<tr><th>Bahan sampul</th><td>Bertekstur urat atau pasir</td><td>Bertekstur urat atau pasir, atau linen tekstur pasir (khusus press)</td></tr>
<tr><th>Logo</th><td>Poly (hot print) emas, silver, atau biru tua</td><td>Poly (hot print) emas atau silver, cocok untuk logo Garuda</td></tr>
<tr><th>Paling sering untuk</th><td>Sampul raport, paling banyak dipesan</td><td>Map ijazah dan sekolah yang ingin tampilan resmi</td></tr>
</tbody>
</table>
<p>Kalau masih ragu, kirim foto sampul raport yang sekarang dipakai sekolah. Kami cocokkan model, bahan, dan logonya.</p>

<h2>Yang perlu disiapkan sekolah sebelum memesan</h2>
<ul>
<li><strong>Ukuran</strong>: A4 atau F4/Folio, mengikuti kertas rapor yang dicetak sekolah (Kurikulum Merdeka maupun K13).</li>
<li><strong>Jumlah lembar</strong>: isi dalam berupa plastik mika atau PP bening, 20–120 lembar atau sesuai jumlah lembar rapor. Di atas 100 lembar kami sarankan ring binder.</li>
<li><strong>Logo</strong>: file logo resolusi tinggi (JPG, PNG, PDF, atau CDR) dan warna yang diinginkan.</li>
<li><strong>Warna sampul</strong>: bebas mengikuti warna sekolah. Setiap warna minimal 50 pcs, jadi hitung kebutuhan per jenjang atau per warna.</li>
<li><strong>Tambahan</strong> (opsional): siku besi emas atau silver, jendela nama, dan kantong dalam.</li>
<li><strong>Waktu</strong>: produksi 5–14 hari kerja setelah desain disetujui dan DP masuk, jadi pesan jauh sebelum hari pembagian rapor.</li>
</ul>
<p>Desain dan mockup sampul kami buatkan gratis sebelum produksi. Sekolah menyetujui tampilannya dulu, baru produksi berjalan.</p>

<h2>Rapor dan ijazah bisa seragam</h2>
${c.img('/raporsekolah/img/stack-alazhar', 'Map ijazah custom Al-Azhar Kelapa Gading lima pilihan warna')}
<p>Map ijazah bisa dibuat dengan model, bahan, dan logo yang sama dengan sampul raport, seperti map ijazah <strong>Al-Azhar Kelapa Gading</strong> dalam lima pilihan warna di atas. Desain yang sudah disetujui untuk rapor tinggal dipakai lagi.</p>

<div class="cta">
<p><strong>Ingin sampul raport seperti contoh di atas untuk sekolah Anda?</strong> Lihat pilihan model dan contoh lainnya di halaman <a href="/raporsekolah/">sampul raport &amp; map ijazah custom</a>, atau kirim foto contoh yang Anda punya lewat WhatsApp.</p>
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
    updated: '2026-12-01',
    image: '/assets/katalog/clear-holder-folio',
    imageAlt: 'Clear holder Folio Agatha Felix',
    body: (c) => `
<p class="lead">Map plastik ada banyak jenisnya, dan namanya sering berbeda-beda di tiap toko. Sebagai pabrik map plastik di Bekasi Timur, kami rangkum jenis-jenis yang paling sering dipakai kantor dan sekolah, ukurannya, dan kegunaannya, supaya Anda tidak salah beli.</p>

<h2>Bahan map plastik</h2>
<p>Hampir semua map plastik dibuat dari <strong>polypropylene (PP)</strong>: ringan, lentur, dan anti air, sehingga dokumen tetap aman saat hujan atau terkena tumpahan. Yang membedakan adalah <strong>ketebalannya</strong>. Map tipis (sekitar 0,12 cm) cocok untuk pemakaian sehari-hari yang ringan, sedangkan map tebal (sekitar 0,18 cm) lebih kaku dan tahan lama. Untuk dokumen penting seperti sertifikat dan akta, ada juga map dari kulit sintetis.</p>

<h2>Ukuran map: ikuti ukuran kertasnya</h2>
<p>Ukuran map plastik mengikuti kertas yang akan disimpan, dan map selalu sedikit lebih besar dari kertasnya:</p>
<ul>
<li><strong>A4</strong>: untuk kertas A4 (21 × 29,7 cm), ukuran surat dan dokumen kantor pada umumnya.</li>
<li><strong>Folio / F4</strong>: untuk kertas F4 yang lebih panjang dari A4. Map Folio juga muat kertas A4, jadi paling aman kalau dokumen Anda campuran.</li>
<li><strong>A3</strong>: untuk gambar, poster, atau dokumen besar.</li>
<li><strong>A5</strong>: setengah A4, untuk catatan, kartu, dan alat tulis kecil.</li>
</ul>

<h2>Jenis-jenis map plastik</h2>
<h3>Clear holder (map display)</h3>
<p>Buku berisi kantong-kantong plastik bening (20, 40, atau 60 lembar). Dokumen tersusun rapi dan tinggal dibolak-balik tanpa dikeluarkan. Cocok untuk portofolio, sertifikat, dan arsip.</p>
<h3>Map kancing</h3>
<p>Map amplop dengan kancing jepret. Muat kertas F4 dan A4. Paling umum untuk mengirim dan membawa dokumen.</p>
<h3>Map tali</h3>
<p>Map amplop dengan tutup tali lilit dan bukaan di atas. Dokumen tidak mudah tercecer, cocok untuk dokumen penting.</p>
<h3>Business file</h3>
<p>Map dengan kantong depan dan label di punggung, sehingga mudah diberi nama dan disusun di rak. Sering dipakai untuk proposal dan berkas lamaran.</p>
<h3>Map L (clear sleeves)</h3>
<p>Map transparan berbentuk huruf L, terbuka di dua sisi. Ringan dan warna-warni, enak untuk mengelompokkan tugas sekolah atau lampiran.</p>
<h3>Zipper bag</h3>
<p>Tas map beresleting, ada yang polos, setengah jaring, bertali, atau dengan name card. Muat kertas dan alat tulis sekaligus, favorit untuk anak sekolah.</p>
<h3>Carry file</h3>
<p>Tas dokumen PP yang kokoh dengan pengunci caps lock dan pegangan, atau dengan kancing jepret, untuk membawa dokumen ke mana-mana.</p>
<h3>Map executive (dokumen keeper)</h3>
<p>Map premium dari kulit sintetis dengan resleting, untuk sertifikat, akta, dan dokumen berharga.</p>
<h3>Expanding file (map bersekat)</h3>
<p>Map akordion dengan banyak sekat dan tali elastis, untuk memisahkan arsip per kategori dalam satu map.</p>

<h2>Ringkasan ukuran dan harga mulai</h2>
<p>Ukuran di bawah adalah ukuran map buatan pabrik kami, langsung dari katalog. Harga yang tertera adalah harga <strong>mulai</strong>; harga per jumlah, ukuran, dan warna kami kirim lewat WhatsApp.</p>
${c.katalogTable()}

<h2>Satuan, lusin, atau grosir?</h2>
<p>Sebagian map dijual <strong>per lusin (12 pcs)</strong>, misalnya map kancing, map tali, business file, dan map L, karena biasanya dibeli dalam jumlah banyak. Clear holder, zipper bag, carry file, dan map executive dijual <strong>per pcs</strong>. Untuk pembelian grosir, harga per pcs makin ekonomis.</p>

<h2>Pilih map sesuai kebutuhan</h2>
<ul>
<li><strong>Arsip banyak lembar</strong>: clear holder 40–60 lembar, atau expanding file untuk arsip per kategori.</li>
<li><strong>Kirim atau bawa dokumen</strong>: map kancing, map tali, atau carry file.</li>
<li><strong>Proposal dan lamaran</strong>: business file atau clear holder.</li>
<li><strong>Anak sekolah</strong>: zipper bag dan map L.</li>
<li><strong>Dokumen penting</strong>: map executive (dokumen keeper).</li>
</ul>
<p>Butuh map dengan logo sekolah atau perusahaan? Clear holder, business file, dan zipper bag bisa dicetak logo mulai 50 pcs. Lihat <a href="/produk-custom/">map custom logo</a>.</p>

<div class="cta">
<p><strong>Semua map di atas kami produksi sendiri</strong> dan bisa dibeli satuan, lusinan, atau grosir dengan pengiriman ke seluruh Indonesia. Lihat foto dan detailnya di <a href="/produk-standar/">katalog map plastik</a>.</p>
${c.wa('Halo Agatha Felix, saya baca artikel jenis map plastik di blog. Saya mau tanya harga map.', 'Tanya harga map di WhatsApp')}
</div>
`,
  },
];
