// =============================================================================
//  HALAMAN PRODUK CUSTOM  (agatha-felix.com/<slug>/)
// -----------------------------------------------------------------------------
//  Satu halaman per produk custom yang dicari orang di Google. Aturannya:
//  - Hanya foto pesanan asli. Produk tanpa foto pesanan belum dibuatkan halaman
//    (map sertifikat/seminar menunggu foto dari pabrik).
//  - Spesifikasi sama dengan sheet produk di /produk-custom/ (CustomProduk.jsx).
//  - Jangan membuat halaman yang bersaing dengan halaman lain: rapor dan map
//    ijazah sudah dimiliki /raporsekolah/.
//  - faq: tanya-jawab yang tampil di halaman dan ikut jadi schema FAQPage.
//  body(c): sama seperti artikel blog (c.img, c.gallery, c.wa, c.ask), plus
//  c.mulai(slug) = harga mulai produk standar dari katalog.
// =============================================================================

export const LANDINGS = [
  {
    slug: 'clear-holder-custom',
    title: 'Clear Holder Custom Logo dari Pabrik di Bekasi | Agatha Felix',
    h1: 'Clear Holder Custom Logo untuk Sekolah, Kantor, dan Acara',
    description:
      'Clear holder custom logo langsung dari pabrik di Bekasi: logo poly di sampul PP atau sampul full printing. Mulai 50 pcs, mockup gratis sebelum produksi.',
    updated: '2026-12-17',
    image: '/raporsekolah/img/clearholder',
    imageAlt: 'Clear holder custom kuning SMPK 3 Penabur Jakarta dengan logo poly biru tua',
    produk: 'Clear holder custom logo',
    faq: [
      ['Minimal pesan clear holder custom berapa?', 'Minimal 50 pcs per desain atau per warna sampul. Makin banyak, makin ekonomis harga per pcs-nya.'],
      ['Berapa lama produksinya?', '5–14 hari kerja setelah desain disetujui dan DP masuk, tergantung jumlah dan tingkat kerumitan.'],
      ['Saya hanya punya logo, belum ada desain. Bisa?', 'Bisa. Kirim logo (JPG, PNG, PDF, atau CDR) dan warna yang diinginkan, kami buatkan mockup gratis dan revisi sampai cocok.'],
      ['Ongkos kirimnya bagaimana?', 'Gratis ongkir Jabodetabek untuk pesanan minimal 50 pcs. Ke luar Jabodetabek kami kirim lewat ekspedisi, ongkirnya dihitung saat penawaran.'],
    ],
    body: (c) => `
<p class="lead">Clear holder adalah buku berisi kantong plastik bening untuk menyimpan dan menampilkan dokumen. Di pabrik kami di Bekasi Timur, sampulnya bisa diberi logo sekolah, perusahaan, atau acara Anda, dengan dua cara: logo di-poly di atas sampul PP berwarna, atau sampul dicetak penuh sesuai desain.</p>
${c.img('/raporsekolah/img/clearholder', 'Clear holder custom kuning SMPK 3 Penabur Jakarta dengan logo poly biru tua', 'SMPK 3 Penabur Jakarta · sampul PP kuning, logo poly biru tua')}

<h2>Dua pilihan: logo poly atau full printing</h2>
<div class="tbl"><table>
<thead><tr><th></th><th>Clear holder poly</th><th>Clear holder full printing</th></tr></thead>
<tbody>
<tr><th>Tampilan</th><td>Sampul PP berwarna, logo dan tulisan dicetak foil (hot print)</td><td>Seluruh sampul dicetak sesuai desain: foto, gambar, atau warna brand</td></tr>
<tr><th>Warna</th><td>12 warna sampul PP stok, poly emas, silver, atau biru tua</td><td>Bebas mengikuti desain; bagian yang tidak tercetak memakai warna dasar PP</td></tr>
<tr><th>Cocok untuk</th><td>Sekolah dan kantor yang ingin tampilan rapi dan resmi</td><td>Acara, seminar, dan perusahaan yang ingin tampil penuh warna</td></tr>
<tr><th>Yang dikirim</th><td>Logo dan warna yang diinginkan</td><td>File desain, kami sesuaikan dan uji cetak dulu</td></tr>
</tbody>
</table></div>

<h2>Contoh pesanan</h2>
${c.gallery([
  ['/assets/portfolio/clearholder-symphonia', 'Clear holder full printing Symphonia, Summarecon Serpong', 'Symphonia, Summarecon Serpong · full printing'],
  ['/assets/portfolio/clearholder-permata', 'Clear holder full printing PermataBank KPR', 'PermataBank KPR · full printing'],
  ['/assets/products/clear-holder', 'Pilihan warna sampul PP clear holder Agatha Felix', 'Warna sampul PP untuk model poly'],
])}
<p>Untuk Symphonia di Summarecon Serpong dan PermataBank KPR kami membuat clear holder full printing, dengan seluruh sampul dicetak sesuai materi promosi mereka. Untuk sekolah seperti SMPK 3 Penabur Jakarta, model poly lebih sering dipilih: sampul PP berwarna dengan logo foil yang tahan lama.</p>

<h2>Spesifikasi yang bisa dipilih</h2>
<ul>
<li><strong>Ukuran</strong>: A4 atau F4/Folio. Ukuran lain bisa ditanyakan.</li>
<li><strong>Warna sampul PP</strong>: bening, putih susu, abu-abu, hitam, biru, biru tosca, hijau, hijau stabilo, kuning, merah, pink, atau ungu.</li>
<li><strong>Warna poly</strong>: emas, silver, atau biru tua. Warna lain seperti putih, merah, atau hologram kami konfirmasi dulu hasilnya.</li>
<li><strong>Isi</strong>: kantong plastik mika atau PP bening, 20 sampai 120 lembar.</li>
<li><strong>Tambahan</strong>: jendela nama di sampul.</li>
</ul>
<p>Minimal 50 pcs per desain. Desain dan mockup kami buatkan gratis, dan produksi baru berjalan setelah Anda menyetujui tampilannya. Clear holder polos tanpa logo juga tersedia di <a href="/clear-holder/">halaman Clear Holder standar</a>, mulai ${c.mulai('clear-holder')}.</p>
${c.ask('Mau lihat dulu seperti apa clear holder dengan logo Anda? Kirim logonya, kami buatkan mockup gratis.', 'Halo Agatha Felix, saya mau tanya clear holder custom logo. Saya kirim logonya di chat ini.', 'Minta mockup gratis')}

<h2>Coba sendiri sebelum memesan</h2>
<p>Di <a href="/produk-custom/#simulator">Simulator Desain</a> Anda bisa memilih Clear Holder, warna sampul PP, dan warna poly, lalu memasang logo dan nama untuk melihat hasilnya. Spesifikasi lengkap seperti ukuran dan jumlah lembar bisa diatur di <a href="/produk-custom/#custom-clear-holder-poly">Clear Holder Poly</a> atau <a href="/produk-custom/#custom-clear-holder-print">Clear Holder Full Printing</a>, lalu langsung dikirim ke WhatsApp kami.</p>
`,
  },
];
