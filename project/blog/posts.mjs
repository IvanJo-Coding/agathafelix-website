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
//    ctx.ukuran(slug)      ukuran satu tipe dari katalog, misalnya 'map-kancing-tebal'
//  - faq (opsional): [[tanya, jawab], ...] tampil di akhir dan jadi schema FAQPage.
//  - closing(ctx) (opsional): kotak penutup setelah faq.
//    Bungkus tabel buatan sendiri dengan <div class="tbl">…</div>.
//  Harga: hanya "harga mulai" lewat katalogTable(), jangan daftar harga lengkap.
// =============================================================================

export const POSTS = [
  {
    slug: 'contoh-sampul-raport-sd-smp-sma',
    title: 'Contoh Sampul Raport SD, SMP, SMA: 9 Foto Pesanan Asli',
    h1: 'Contoh Sampul Raport SD, SMP, dan SMA dari Pabrik Kami',
    description:
      'Lihat contoh sampul raport SD, SMP, dan SMA yang benar-benar dipesan sekolah, dari hijau tua logo emas sampai maroon jahit. Plus beda jahit dan press.',
    published: '2026-12-01',
    updated: '2026-12-24',
    image: '/raporsekolah/img/jahit-red',
    imageAlt: 'Sampul raport SMA jahit maroon SMAK 1 Penabur Jakarta',
    body: (c) => `
<p class="lead">Lihat sampul hijau tua berlogo emas untuk SDI Al Masnuniyah, lalu bandingkan tepi jahit dan press pada pesanan SMP. Semua contoh ini kami buat di pabrik Agatha Felix, Bekasi Timur.</p>
<nav class="ask-inline" aria-label="Contoh berdasarkan jenjang"><a href="#sd">Contoh SD</a><a href="#smp">Contoh SMP</a><a href="#sma">Contoh SMA</a><a href="/raporsekolah/">Pesan sampul sekolah</a></nav>
${c.img('/raporsekolah/img/collection', 'Sampul raport dan map ijazah custom SMAK Penabur, SPH Lippo Cikarang, SMAK 1 Penabur Jakarta', 'Sebagian pesanan sekolah: SMAK Penabur, SPH Lippo Cikarang, SMAK 1 Penabur Jakarta')}

<h2 id="apa-itu">Apa itu sampul raport?</h2>
<p>Sampul raport adalah map tebal berlogo sekolah untuk menyimpan lembar rapor siswa selama beberapa tahun. Isinya kantong plastik bening, satu kantong untuk satu lembar rapor, jadi rapor tiap semester tinggal diselipkan.</p>
<p>Nama lain sampul raport adalah map raport, map rapor, atau cover raport. Barangnya sama, hanya sebutannya yang berbeda di tiap sekolah. Ukurannya mengikuti kertas rapor: A4 (21 × 29,7 cm) atau F4/Folio.</p>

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
<p><a href="/map-ijazah/">Map ijazah</a> bisa dibuat dengan model, bahan, dan logo yang sama dengan sampul raport. Map ijazah Al-Azhar Kelapa Gading di atas dibuat dalam lima pilihan warna. Kalau desain rapor sudah disetujui, desain itu tinggal dipakai lagi untuk ijazah. Baca juga <a href="/blog/apakah-ijazah-boleh-dilaminating/">apakah ijazah boleh dilaminating</a>.</p>

<div class="cta">
<p>Contoh model lain ada di halaman <a href="/raporsekolah/">sampul raport &amp; map ijazah custom</a>. Kalau sekolah Anda sudah punya sampul lama, kirim fotonya lewat WhatsApp dan kami bantu buatkan yang serupa.</p>
${c.wa('Halo Agatha Felix, saya lihat contoh sampul raport di blog. Saya mau tanya untuk sekolah kami.', 'Tanya sampul raport di WhatsApp')}
</div>
`,
  },
  {
    slug: 'jenis-map-plastik-dan-ukurannya',
    title: '10 Jenis Map Plastik, Namanya, dan Kegunaannya (Ada Foto)',
    h1: 'Jenis-Jenis Map Plastik dan Ukurannya: Panduan Memilih',
    description:
      'Map yang pakai kancing itu namanya apa? Kenali 10 jenis map plastik lewat fotonya, dari map L sampai clear holder, lengkap dengan harga mulainya.',
    published: '2026-12-01',
    updated: '2026-12-24',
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
<li><strong>A4</strong>: untuk kertas A4 (21 × 29,7 cm), ukuran surat dan dokumen kantor pada umumnya. Beda A4 dan F4 kami jelaskan di <a href="/blog/ukuran-map-folio-f4-a4/">panduan ukuran map Folio, F4, dan A4</a>.</li>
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
  {
    slug: 'apakah-ijazah-boleh-dilaminating',
    title: 'Apakah Ijazah Boleh Dilaminating? Ini Cara Aman Menyimpannya',
    h1: 'Apakah Ijazah Boleh Dilaminating?',
    description:
      'Ijazah sebaiknya tidak dilaminating karena sifatnya permanen. Baca alasannya, beda laminasi dan enkapsulasi, dan cara menyimpan ijazah supaya awet.',
    published: '2026-12-24',
    updated: '2026-12-24',
    image: '/raporsekolah/img/stack-alazhar',
    imageAlt: 'Map ijazah custom Al-Azhar Kelapa Gading lima pilihan warna',
    body: (c) => `
<p class="lead"><strong>Sebaiknya jangan.</strong> Sekali dilaminating, plastiknya menempel terus di ijazah. Kalau suatu hari keaslian ijazah itu perlu diperiksa, atau kertasnya perlu diperbaiki, plastiknya tidak bisa dibuka tanpa risiko ikut merusak kertasnya. Larangan resminya memang tidak kami temukan, tapi lembaga arsip juga tidak menyarankannya.</p>
${c.img('/raporsekolah/img/stack-alazhar', 'Map ijazah custom Al-Azhar Kelapa Gading lima pilihan warna', 'Map ijazah buatan pabrik kami: ijazah diselipkan, tidak direkatkan')}

<h2>Kenapa ijazah tidak disarankan dilaminating?</h2>
<p>Niatnya pasti baik: supaya ijazah tidak sobek, tidak kena air, dan awet sampai puluhan tahun. Masalahnya, laminating itu jalan satu arah. Lemnya menempel ke kertas, dan begitu sudah jadi, Anda tidak bisa berubah pikiran.</p>
<p>Padahal ijazah termasuk dokumen yang sewaktu-waktu perlu dilihat aslinya. Petugas bisa saja ingin memeriksa kertas, tanda tangan, atau capnya langsung, dan lapisan plastik membuat itu lebih sulit. Begitu juga kalau kertas di dalamnya mulai rusak, karena orang yang mau memperbaikinya harus berurusan dengan plastiknya dulu.</p>
<p>ANRI dan Arsip Jakarta juga berpendapat serupa. Dalam <a href="https://news.detik.com/berita/d-8070899/bedanya-enkapsulasi-dan-laminasi-pada-dokumen-beserta-prosesnya/amp" target="_blank" rel="noopener">penjelasan yang dikutip detik</a>, ijazah masuk daftar dokumen yang tidak disarankan untuk dilaminasi, bersama akta kelahiran, buku nikah, dan Kartu Keluarga.</p>
<p>Lalu apakah dilarang? Kami sempat membaca dua aturan soal ijazah, Permendikbudristek 58/2024 dan Kepmen 177/2026. Isinya tentang cara menerbitkan dan mengganti ijazah, dan kami tidak menemukan bagian yang membahas laminating. Tapi kampus atau kantor tujuan Anda bisa saja punya syarat sendiri, jadi ikuti syarat mereka.</p>

<h2>Laminasi atau enkapsulasi: apa bedanya?</h2>
<p>Ada cara lain yang sekilas mirip, namanya enkapsulasi. Dari luar sama-sama terlihat seperti kertas di dalam plastik, tapi pada enkapsulasi ijazahnya tidak ikut dilem.</p>
<div class="tbl"><table>
<thead><tr><th></th><th>Laminasi</th><th>Enkapsulasi</th></tr></thead>
<tbody>
<tr><th>Cara kerja</th><td>Dokumen direkatkan di antara dua lapisan</td><td>Dokumen diapit dua lembar plastik, hanya tepi plastiknya yang direkatkan</td></tr>
<tr><th>Bisa dibuka lagi</th><td>Tidak, sifatnya permanen</td><td>Bisa, kertas asli tidak ikut terekat</td></tr>
<tr><th>Untuk ijazah</th><td>Tidak disarankan</td><td>Lebih aman untuk ijazah yang mulai rapuh</td></tr>
</tbody>
</table></div>

<h2>Cara menyimpan ijazah supaya awet</h2>
<p>Untuk ijazah yang kondisinya masih bagus, Anda tidak butuh cara yang rumit. Cukup <strong>selipkan di kantong plastik bening</strong>, lalu taruh di map yang kaku. Debu dan tangan basah tidak langsung kena kertas, dan ijazahnya tetap bisa dikeluarkan kapan saja.</p>
<p>Kenapa mapnya harus kaku? Karena map tipis ikut menekuk waktu tertindih barang lain, dan ijazah di dalamnya ikut terlipat. Map ijazah berkarton atau map kulit sintetis beresleting lebih aman untuk ini. Simpan di tempat yang kering dan tidak kena matahari langsung, dan jangan distaples atau dilubangi supaya muat di ordner.</p>
<p>Satu lagi yang gampang terlupa: <strong>pindai ijazahnya sekarang</strong>, mumpung masih bagus, lalu simpan filenya. Untuk melamar kerja, pakai salinan atau legalisirnya, jadi yang asli tidak perlu sering keluar rumah.</p>
<p>Ukuran mapnya ikuti kertasnya. Ijazah sekolah sekarang dicetak di kertas A4, sedangkan transkrip nilainya boleh A4 atau F4. Bandingkan ukurannya di <a href="/blog/ukuran-map-folio-f4-a4/">panduan ukuran map Folio, F4, dan A4</a>.</p>
${c.ask('Sekolah atau kampus Anda perlu map ijazah berlogo untuk kelulusan? Kami buatkan mockup gratis, mulai 50 pcs.', 'Halo Agatha Felix, saya baca artikel soal laminating ijazah. Saya mau tanya map ijazah untuk sekolah / kampus kami.', 'Tanya map ijazah')}

<h2>Ijazah sudah telanjur dilaminating atau rusak?</h2>
<p>Kalau sudah telanjur, jangan panik dan jangan dikelupas sendiri, karena tinta dan kertasnya bisa ikut terangkat. Selama masih terbaca, biarkan saja seperti itu, lalu tanyakan ke instansi tujuan apakah masih diterima.</p>
<p>Kalau ijazahnya rusak atau hilang, hubungi sekolah yang menerbitkannya. Menurut <a href="https://peraturan.go.id/filespengundangan/permendikbudristek-no-58-tahun-2024.pdf" target="_blank" rel="noopener">Permendikbudristek 58/2024</a>, caranya tergantung kapan ijazah itu terbit:</p>
<ul>
<li><strong>Sebelum tahun ajaran 2024/2025</strong>: sekolah membuat surat keterangan pengganti yang nilainya sama dengan ijazah.</li>
<li><strong>Tahun ajaran 2024/2025 dan sesudahnya</strong>: ijazah bisa diterbitkan ulang dengan nomor yang sama. Kalau tanda tangannya elektronik dan file aslinya masih ada, tinggal dicetak ulang.</li>
</ul>
<p>Ini berlaku untuk ijazah SD sampai SMA/SMK. Untuk ijazah kuliah, tanyakan ke kampusnya.</p>
`,
    faq: [
      ['Apakah ijazah yang dilaminating masih berlaku?', 'Kami tidak menemukan aturan yang membuat ijazah tidak berlaku hanya karena dilaminating. Tetapi instansi yang memeriksa keasliannya bisa meminta dokumen lain, jadi tanyakan dulu ke instansi tujuan.'],
      ['Lebih baik ijazah disimpan di map apa?', 'Map yang kaku dengan kantong plastik bening di dalamnya, ukuran A4 atau F4 sesuai kertasnya. Ijazah cukup diselipkan supaya tidak terlipat dan tetap mudah dikeluarkan.'],
      ['Apakah boleh ijazah dimasukkan ke clear holder?', 'Boleh. Satu lembar per kantong, dan pilih ukuran yang lebih besar dari kertasnya supaya ujungnya tidak tertekuk.'],
    ],
    closing: (c) => `<div class="cta">
<p>Kami membuat <a href="/map-ijazah/">map ijazah berlogo sekolah</a> model jahit dan press di pabrik kami di Bekasi Timur. Kirim logo sekolah atau foto map yang sekarang dipakai.</p>
${c.wa('Halo Agatha Felix, saya mau minta harga map ijazah custom. Saya kirim logo / foto contohnya ya.', 'Minta harga map ijazah')}
</div>`,
  },
  {
    slug: 'ukuran-map-folio-f4-a4',
    title: 'Ukuran Map Folio, F4, dan A4 dalam cm: Pilih yang Mana?',
    h1: 'Ukuran Map Folio, F4, dan A4: Mana yang Pas untuk Dokumen Anda?',
    description:
      'Ukuran kertas A4, F4/Folio, A3, dan A5 dalam cm, beda A4 dan F4, serta ukuran map kancing, map L, clear holder, dan business file yang pas.',
    published: '2026-12-24',
    updated: '2026-12-24',
    image: '/assets/products/business-file',
    imageAlt: 'Map kancing Folio Agatha Felix dalam lima warna transparan',
    body: (c) => `
<p class="lead"><strong>Kertas F4 atau Folio berukuran sekitar 21 × 33 cm, sedangkan A4 21 × 29,7 cm.</strong> F4 lebih panjang 3,3 cm, jadi map A4 akan membuat ujung kertas F4 keluar atau tertekuk. Kalau dokumen Anda campuran, pilih map ukuran Folio.</p>

<h2>Ukuran kertas A4, F4, A3, dan A5 dalam cm</h2>
<div class="tbl"><table>
<thead><tr><th>Kertas</th><th>Lebar × panjang</th><th>Biasanya untuk</th></tr></thead>
<tbody>
<tr><th>A5</th><td>14,8 × 21 cm</td><td>Catatan dan buku kecil</td></tr>
<tr><th>A4</th><td>21 × 29,7 cm</td><td>Surat, laporan, ijazah sekolah</td></tr>
<tr><th>F4 / Folio</th><td>21 × 33 cm (kadang ditulis 21,5 × 33 cm)</td><td>Kontrak, formulir, berkas sekolah dan kantor</td></tr>
<tr><th>A3</th><td>29,7 × 42 cm</td><td>Gambar, denah, poster</td></tr>
</tbody>
</table></div>

<h2>Apakah Folio sama dengan F4?</h2>
<p>Di Indonesia, ya. Ada toko yang menulis Folio, ada yang menulis F4, tapi kertas yang dimaksud sama. Jadi kalau di map tertulis Folio, kertas F4 Anda muat di situ.</p>
<p>Yang perlu diingat, ukuran F4 bisa beda beberapa milimeter antar merek kertas. A4, A3, dan A5 mengikuti standar internasional ISO, sedangkan F4 tidak.</p>

<h2>Pernah ada yang salah ukuran</h2>
<p>Soal ukuran ini kami punya cerita sendiri. Pernah ada customer yang ternyata salah ukuran, dan kami tidak bisa menggantinya lagi karena desainnya sudah di-ACC oleh customer itu sendiri.</p>
<p>Karena kejadian itu, sekarang kami memakai form persetujuan desain. Sebelum pesanan custom diproduksi, customer melihat lagi gambar, ukuran, warna, dan jumlahnya, baru tanda tangan. Jadi kalau ada angka yang keliru, bisa ketahuan selagi masih bisa diubah.</p>
<p>Anda juga bisa mencegahnya dari rumah, dan alatnya cuma penggaris. Ambil lembar yang paling panjang, ukur lebar dan panjangnya, lalu cari map yang sisi dalamnya lebih besar dari angka itu. Kalau masih ragu, foto kertasnya di samping penggaris dan kirim ke kami.</p>

<h2>Ukuran map plastik Folio dan A4</h2>
${c.img('/assets/products/business-file', 'Map kancing Folio Agatha Felix dalam lima warna transparan', 'Map kancing Folio muat kertas F4 dan A4')}
<p>Map yang pas selalu sedikit lebih besar dari kertasnya. Kalau ukurannya persis sama, berkas susah masuk dan ujungnya cepat lecek. Ini ukuran map yang kami produksi, sama seperti di <a href="/produk-standar/">katalog map plastik</a>:</p>
<div class="tbl"><table>
<thead><tr><th>Map</th><th>Folio (muat F4)</th><th>A4</th></tr></thead>
<tbody>
<tr><th><a href="/map-kancing/">Map kancing</a></th><td>${c.ukuran('map-kancing-tebal')}</td><td>Pakai Folio</td></tr>
<tr><th><a href="/map-l/">Map L bening</a></th><td>${c.ukuran('clear-sleeves-folio')}</td><td>${c.ukuran('clear-sleeves-a4')}</td></tr>
<tr><th><a href="/business-file/">Business file</a></th><td>${c.ukuran('business-file-folio')}</td><td>${c.ukuran('business-file-a4')}</td></tr>
<tr><th><a href="/clear-holder/">Clear holder</a></th><td>${c.ukuran('clear-holder-folio')}</td><td>${c.ukuran('clear-holder-a4')}</td></tr>
<tr><th><a href="/produk-standar/#map-tali">Map tali</a></th><td>${c.ukuran('map-tali')}</td><td>Pakai Folio</td></tr>
</tbody>
</table></div>
<p>Pada tipe A4, angka di tabel mengikuti ukuran kertasnya. Untuk gambar besar ada clear holder A3 (${c.ukuran('clear-holder-a3')}), dan untuk catatan kecil ada tipe A5 (${c.ukuran('clear-holder-a5')}).</p>
${c.ask('Masih ragu ukurannya? Sebutkan ukuran kertas dan jumlah lembarnya, kami bantu pilihkan map.', 'Halo Agatha Felix, saya baca artikel ukuran map di blog. Kertas saya ukuran ..., sekitar ... lembar. Map apa yang pas?', 'Tanya ukuran map')}

<h2>Pilih map Folio atau A4?</h2>
<p>Kalau isi map Anda campur-campur, <strong>ambil Folio</strong>. Kertas A4 tetap masuk, dan F4 tidak tertekuk. Map A4 baru lebih enak dipakai kalau Anda yakin semua kertasnya A4, karena ukurannya lebih ringkas di rak.</p>
<p>Untuk <strong>map lamaran kerja</strong>, lihat kertas yang paling panjang. CV dan surat lamaran mungkin A4, tapi kalau ada satu saja formulir F4, pakai map Folio.</p>
<p><strong>Rapor dan ijazah</strong> jangan ditebak. Sekolah bisa memakai A4 atau F4 untuk rapor, jadi ukur lembar aslinya sebelum memesan <a href="/raporsekolah/">sampul raport</a> atau <a href="/map-ijazah/">map ijazah</a>.</p>
<p>Terakhir, lihat juga tebal tumpukannya. Map L enak untuk beberapa lembar, tapi tidak punya ruang samping. Untuk berkas yang tebal, clear holder atau <a href="/zipper-bag/">zipper bag</a> lebih cocok.</p>
`,
    faq: [
      ['Ukuran map Folio berapa cm?', 'Tergantung jenis mapnya. Kertas Folio/F4 sekitar 21 × 33 cm, dan map Folio dibuat lebih besar supaya muat. Ukuran tiap map ada di tabel di atas.'],
      ['Apa perbedaan A4 dan F4?', 'Lebarnya hampir sama, sekitar 21 cm. Bedanya di panjang: A4 29,7 cm dan F4 sekitar 33 cm, jadi F4 lebih panjang 3,3 cm.'],
      ['Apakah kertas A4 muat di map Folio?', 'Muat. Map Folio lebih panjang dari kertas A4, jadi masih ada sisa ruang di ujungnya.'],
      ['Apakah kertas F4 muat di map A4?', 'Tidak pas. Ujung kertas F4 akan keluar atau tertekuk karena lebih panjang sekitar 3,3 cm.'],
    ],
    closing: (c) => `<div class="cta">
<p>Baca juga <a href="/blog/jenis-map-plastik-dan-ukurannya/">jenis-jenis map plastik dan harga mulainya</a>. Semua map di tabel kami jual satuan atau lusinan, dan kami kirim ke seluruh Indonesia.</p>
${c.wa('Halo Agatha Felix, saya baca artikel ukuran map di blog. Saya mau tanya harga map.', 'Tanya harga map di WhatsApp')}
</div>`,
  },
  {
    slug: 'map-untuk-lamaran-kerja',
    title: 'Map untuk Lamaran Kerja: Warna, Ukuran, dan Cara Menulisnya',
    h1: 'Map untuk Lamaran Kerja: Pilih yang Mana dan Ditulis Apa?',
    description:
      'Bingung pilih map lamaran kerja? Ini warna dan ukuran yang aman, tulisan di depan map beserta contohnya, dan urutan berkas di dalamnya.',
    published: '2026-12-24',
    updated: '2026-12-24',
    image: '/assets/katalog/business-file-foto-1',
    imageAlt: 'Business File biru dan ungu dengan kantong depan, bisa dipakai untuk map lamaran kerja',
    body: (c) => `
<p class="lead"><strong>Pakai map cokelat ukuran Folio kalau lowongannya tidak meminta map tertentu.</strong> Map itu gampang dicari, murah, dan muat kertas A4 maupun F4. Kalau lowongannya menyebut warna atau jenis map, ikuti saja yang tertulis di sana.</p>

<h2>Warna map lamaran kerja yang aman</h2>
<p>Kami pabrik map plastik, jadi mungkin Anda mengira kami akan menyuruh membeli map plastik. Untuk lamaran kerja, map kertas cokelat sebenarnya sudah cukup. <a href="https://www.idxchannel.com/milenomic/inilah-penulisan-di-map-lamaran-kerja-yang-benar-dan-tepat/all" target="_blank" rel="noopener">IDX Channel</a> dan <a href="https://glints.com/id/lowongan/amplop-lamaran-kerja/" target="_blank" rel="noopener">Glints</a> juga menyarankan warna itu.</p>
<p>Ada perusahaan yang meminta warna berbeda untuk tiap posisi supaya berkasnya mudah dipilah. Karena itu baca lagi pengumumannya sebelum ke toko. Salah warna memang sepele, tapi berkas Anda bisa masuk ke tumpukan yang keliru.</p>
<p>Map plastik baru terasa gunanya kalau berkas akan sering dibawa, misalnya waktu wawancara atau job fair di musim hujan. Pilih yang bening atau berwarna gelap kalau ingin terlihat rapi.</p>

<h2>Ukuran map: Folio lebih aman daripada A4</h2>
<p>CV dan surat lamaran biasanya dicetak di kertas A4. Masalahnya, fotokopi ijazah atau formulir dari perusahaan kadang F4, dan kertas itu lebih panjang 3,3 cm. Di map Folio keduanya masuk, sedangkan di map A4 ujung kertas F4 akan tertekuk. Angka lengkapnya ada di <a href="/blog/ukuran-map-folio-f4-a4/">panduan ukuran map Folio, F4, dan A4</a>.</p>

<h2>Cara menulis di map lamaran kerja</h2>
<p>Tidak ada aturan resmi soal ini, tapi susunan yang paling umum seperti berikut:</p>
<div class="tbl"><table>
<thead><tr><th>Letak di depan map</th><th>Yang ditulis</th></tr></thead>
<tbody>
<tr><th>Kiri atas</th><td>Nama lengkap, alamat, nomor HP, dan email Anda</td></tr>
<tr><th>Kanan atas</th><td>Posisi yang dilamar, ditambah kode lowongan kalau ada</td></tr>
<tr><th>Kanan bawah</th><td>Kepada Yth. HRD, nama perusahaan, dan alamatnya</td></tr>
</tbody>
</table></div>
<p>Contohnya begini. Ganti isinya dengan data Anda:</p>
<ul>
<li><strong>Kiri atas</strong>: [Nama lengkap], [kelurahan dan kota], [nomor HP], [email]</li>
<li><strong>Kanan atas</strong>: Lamaran: Staf Administrasi, kode ADM-01</li>
<li><strong>Kanan bawah</strong>: Kepada Yth. Bapak/Ibu HRD [nama perusahaan], [alamat perusahaan]</li>
</ul>
<p>Tulis dengan pulpen hitam. Kalau tulisan tangan Anda susah dibaca, ketik lalu tempel. Dan kalau salah tulis, lebih baik ganti map baru daripada dicoret, karena bagian depan inilah yang pertama kali dilihat HRD.</p>
<p>Di map plastik, tinta pulpen gampang luntur. Cetak datanya di selembar kertas, lalu selipkan di balik sampul yang bening atau di kantong depannya.</p>

<h2>Urutan berkas di dalam map</h2>
<p>Kalau lowongannya sudah menyebut urutan, pakai urutan itu. Kalau tidak, kami menyarankan yang paling ingin dibaca HRD ditaruh di atas:</p>
<ol>
<li>Surat lamaran</li>
<li>CV</li>
<li>Fotokopi ijazah dan transkrip nilai</li>
<li>Fotokopi KTP dan pas foto</li>
<li>Sertifikat atau surat pengalaman kerja, kalau ada</li>
</ol>
<p>Ijazah asli jangan ikut dimasukkan, cukup fotokopi atau legalisirnya. Yang asli simpan di rumah, dan <a href="/blog/apakah-ijazah-boleh-dilaminating/">jangan dilaminating</a>.</p>
${c.ask('Mau pakai map plastik untuk lamaran atau job fair? Tanya dulu ukuran dan warnanya, kami bantu pilihkan.', 'Halo Agatha Felix, saya baca artikel map lamaran kerja di blog. Saya mau tanya map plastik ukuran Folio.', 'Tanya map plastik')}

<h2>Kalau mau pakai map plastik</h2>
${c.img('/assets/katalog/business-file-foto-1', 'Business File biru dan ungu dengan kantong depan, bisa dipakai untuk map lamaran kerja', 'Business File punya kantong di depan dan label di punggung')}
<p><a href="/business-file/">Business file</a> paling mirip map lamaran. Ada kantong di bagian depan untuk menyelipkan kertas nama, dan label di punggungnya bisa ditulisi. Kalau berkasnya cuma beberapa lembar, <a href="/map-l/">map L bening</a> lebih ringan. <a href="/clear-holder/">Clear holder</a> cocok untuk pelamar yang membawa portofolio, karena tiap lembar punya kantong sendiri dan bisa dibolak-balik waktu wawancara.</p>
<p>Soal harga, business file mulai ${c.mulai('business-file')} dan map L mulai ${c.mulai('clear-sleeves')}. Dua map itu kami jual per lusin, jadi lebih pas kalau Anda melamar ke banyak tempat atau membelinya bersama teman. Clear holder bisa dibeli satuan, mulai ${c.mulai('clear-holder')}.</p>

<h2>Masih perlu map kalau melamar online?</h2>
<p>Kalau lowongannya hanya meminta email atau formulir online, tidak perlu. Siapkan mapnya waktu Anda dipanggil wawancara, supaya salinan CV dan fotokopi ijazah tidak lecek di tas. Beberapa perusahaan memang masih menerima lamaran di atas kertas, dan di situlah tulisan di depan map tadi terpakai.</p>
`,
    faq: [
      ['Map lamaran kerja warna apa?', 'Cokelat, kalau lowongannya tidak meminta warna lain. Kalau perusahaan menyebut warna tertentu untuk posisi yang dilamar, ikuti warna itu.'],
      ['Bolehkah melamar kerja pakai map plastik?', 'Boleh, selama perusahaan tidak meminta map kertas. Pilih yang bening atau berwarna gelap, lalu selipkan kertas berisi nama dan posisi yang dilamar di bagian depannya.'],
      ['Map lamaran kerja ukuran apa?', 'Folio atau F4. Kertas A4 tetap muat di dalamnya, dan berkas F4 tidak tertekuk.'],
      ['Tulisan di map lamaran kerja ditulis tangan atau diketik?', 'Dua-duanya boleh asalkan rapi dan mudah dibaca. Kalau diketik, cetak di kertas lalu tempel di depan map.'],
    ],
    closing: (c) => `<div class="cta">
<p>Belum yakin map mana yang cocok? Lihat dulu fotonya di <a href="/blog/jenis-map-plastik-dan-ukurannya/">10 jenis map plastik dan kegunaannya</a>, atau langsung tanya kami.</p>
${c.wa('Halo Agatha Felix, saya baca artikel map lamaran kerja di blog. Saya mau tanya harga map plastik.', 'Tanya harga map di WhatsApp')}
</div>`,
  },
];
