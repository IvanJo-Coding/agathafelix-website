// =============================================================================
//  TAMPILAN HALAMAN /map-ijazah/
// -----------------------------------------------------------------------------
//  Isi teks, FAQ, dan meta ada di pages.mjs. File ini hanya tata letaknya:
//  panel kuning dengan animasi cetak poly, pratinjau warna sampul, dan contoh
//  pesanan. Tekstur sampul, siku, dan animasinya dibuat dari foto map ijazah
//  Al-Azhar Kelapa Gading (sumber animasi: project/video/map-ijazah/).
// =============================================================================

const IMG = '/assets/map-ijazah/';

// Warna yang ada di dua foto pesanan (Al-Azhar dan Cikeas). Bukan daftar stok.
export const SAMPUL = [
  ['Navy', '#1C2C42'], ['Biru', '#0B57C4'], ['Merah', '#B0191F'], ['Ungu', '#64108F'],
  ['Hijau', '#0F8A2B'], ['Kuning', '#D9C40A'], ['Hitam', '#333335'],
];
// Poly yang biasa kami produksi, sama dengan simulator di /produk-custom/.
export const POLY = [['Emas', '#D4A93C'], ['Silver', '#C3C7CC'], ['Biru tua', '#1F3A6E']];

const pesan = 'Halo Agatha Felix, saya mau pesan map ijazah custom.\n- Model: Press\n- Warna sampul: Navy\n- Warna logo dan tulisan: Emas\n- Siku logam: Ya\nLogo sekolah saya kirim di chat ini. Mohon harga dan mockup-nya.';

const pilihan = (name, items, isi) => items.map(([label, hex], i) =>
  `<label class="${isi}"><input type="radio" name="${name}" value="${label}"${hex ? ` data-hex="${hex}"` : ''}${i ? '' : ' checked'}><span>${hex ? `<i style="background:${hex}"></i>` : ''}${label}</span></label>`).join('');

export function mapIjazahBody({ page, crumb, faq, wa }) {
  return (c) => `
<section class="ij-hero"><div class="ij-in">
<div class="ij-copy">
${crumb}
<h1>${page.h1}</h1>
<p class="lead">Kirim logo sekolahnya lewat WhatsApp, kami buatkan mockup gratis. Pesan mulai 50 pcs, dan untuk 100 pcs harganya sekitar Rp50.000 per pcs, langsung dari pabrik kami di Bekasi Timur.</p>
<div class="ij-act">${wa('Halo Agatha Felix, saya mau minta harga map ijazah custom. Saya kirim foto contohnya ya.', 'Minta harga map ijazah', 'landing')}<a href="#coba-warna">Coba warna sampulnya</a></div>
</div>
<div class="ij-film">
<img src="${IMG}cetak-poly-1080.webp" srcset="${IMG}cetak-poly-640.webp 640w, ${IMG}cetak-poly-1080.webp 1080w" sizes="(min-width: 900px) 48vw, 100vw" width="1080" height="1080" alt="Map ijazah custom SD Islam Al-Azhar Kelapa Gading warna navy dengan logo emas, di depan map merah, kuning, ungu, dan biru" fetchpriority="high" decoding="async">
<video muted playsinline preload="none" width="800" height="800" aria-hidden="true" tabindex="-1" data-webm="${IMG}cetak-poly.webm" data-mp4="${IMG}cetak-poly.mp4"></video>
<div class="ij-cap"><p>Map ijazah SD Islam Al-Azhar Kelapa Gading</p><button type="button" hidden>Lihat logo emasnya dicetak</button></div>
</div>
</div></section>

<section class="ij-sec" id="coba-warna"><div class="ij-in ij-coba">
<div class="ij-kepala">
<h2>Coba dulu warna map ijazahnya</h2>
<p>Tujuh warna ini kami ambil dari dua pesanan sekolah di bawah. Kalau warna sekolah Anda lain, tulis saja di chat. Pratinjau ini hanya gambaran, dan mockup dengan logo asli kami buatkan gratis.</p>
</div>
<div class="ij-pratinjau">
<div class="sampul" role="img" aria-label="Pratinjau sampul map ijazah" style="--c:#1C2C42;--t:#D4A93C">
<svg class="benang" viewBox="0 0 590 888" preserveAspectRatio="none" aria-hidden="true"><rect x="13" y="13" width="564" height="862" rx="12"/></svg>
<div class="cetak" aria-hidden="true"><b class="nama">Nama Sekolah Anda</b><b class="judul">Ijazah</b><span class="logo">Logo sekolah</span><span class="isi">Nama<br>No. Induk</span></div>
<img class="siku" src="${IMG}siku.webp" width="590" height="888" alt="" loading="lazy" decoding="async">
</div>
</div>
<div class="ij-atur">
<fieldset><legend>Warna sampul</legend><div class="warna">${pilihan('sampul', SAMPUL, 'w')}</div></fieldset>
<fieldset><legend>Logo dan tulisan</legend><div class="tombol">${pilihan('poly', POLY, 'k')}</div><p class="catatan" role="status"></p></fieldset>
<fieldset><legend>Tepi sampul</legend><div class="tombol">${pilihan('model', [['Press'], ['Jahit']], 'k')}</div><label class="cek"><input type="checkbox" name="siku" checked><span>Pakai siku logam di sudut map</span></label></fieldset>
<div class="isian"><label for="ij-nama">Nama sekolah</label><input id="ij-nama" type="text" maxlength="40" autocomplete="organization" placeholder="Contoh: SMA Harapan"></div>
${wa(pesan, 'Kirim pilihan ini', 'simulator')}
</div>
</div></section>

<section class="ij-sec ij-band"><div class="ij-in">
<h2>Contoh map ijazah yang pernah kami buat</h2>
<div class="ij-contoh">
<div>${c.img('/raporsekolah/img/stack-alazhar', 'Map ijazah SD Islam Al-Azhar Kelapa Gading warna navy, merah, kuning, ungu, dan biru dengan logo emas', '')}
<h3>Al-Azhar Kelapa Gading</h3>
<p>Tulisan dan logonya memakai poly emas. Di bagian depan ada jendela kecil untuk nama dan nomor induk, jadi map tidak tertukar waktu dibagikan.</p></div>
<div>${c.img('/raporsekolah/img/stack-cikeas', 'Sampul ijazah Sekolah Alam Cikeas model press dengan logo emboss dalam lima warna', '')}
<h3>Sekolah Alam Cikeas</h3>
<p>Gayanya lain. Logonya ditekan ke permukaan sampul (emboss) tanpa warna, dan sudut mapnya diberi siku logam.</p></div>
</div>
<p>Dua sekolah itu sama-sama memesan dalam lima warna. Cara ini bisa dipakai yayasan yang ingin membedakan jenjang atau jurusan dengan desain yang tetap satu.</p>
</div></section>

<section class="ij-sec"><div class="ij-in ij-dua">
<div>
<h2>Jahit atau press?</h2>
<p>Kalau bingung memilih, lihat tepi mapnya. Model jahit punya garis benang di sekeliling sampul, dan warna benangnya bisa Anda pilih. Model press tidak punya jahitan, sehingga tampilannya lebih polos dan resmi. Untuk ijazah, model press yang lebih sering dipilih.</p>
<div class="tbl"><table>
<thead><tr><th></th><th>Press</th><th>Jahit</th></tr></thead>
<tbody>
<tr><th>Tepi sampul</th><td>Polos, tanpa jahitan</td><td>Dijahit, warna benang bisa dipilih</td></tr>
<tr><th>Bahan</th><td>TPK bertekstur, atau linen tekstur pasir</td><td>TPK bertekstur urat atau pasir</td></tr>
<tr><th>Logo</th><td>Poly emas atau silver, cocok untuk logo Garuda</td><td>Poly emas, silver, atau biru tua</td></tr>
</tbody>
</table></div>
<p>Poly itu tulisan mengilap yang dicetak panas, seperti huruf emas di map Al-Azhar tadi. Siku logam, jendela nama, dan kantong tambahan bisa diminta sekalian.</p>
</div>
<div class="ij-detail">${c.img('/raporsekolah/img/detail-corner', 'Siku logam emas dan jahitan benang emas di sudut map model jahit', 'Model jahit dengan siku logam emas')}${c.img('/assets/portfolio/rapor-press-open', 'Bagian dalam map model press dengan kantong plastik bening', 'Bagian dalam model press, dengan kantong plastik bening')}</div>
</div></section>

<section class="ij-sec ij-band"><div class="ij-in ij-dua ij-ukuran">
<svg viewBox="0 0 300 392" role="img" aria-label="Kertas F4 lebih panjang 3,3 cm daripada A4"><rect x="8" y="22" width="210" height="330" rx="3" class="f4"/><rect x="8" y="319" width="210" height="33" class="sisa"/><rect x="8" y="22" width="210" height="297" rx="3" class="a4"/><text x="24" y="58" class="b">A4</text><text x="24" y="80">21 × 29,7 cm</text><text x="24" y="341" class="b s">F4</text><path d="M230 319h10v33h-10M240 335.500h8"/><text x="254" y="341" class="b s">3,3 cm</text><text x="8" y="378">F4 atau Folio: 21 × 33 cm</text></svg>
<div>
<h2>Ukuran map ijazah: A4 atau F4?</h2>
<p>Ikuti kertas yang paling panjang. Menurut Kepmen 177/2026, ijazah sekolah dicetak di kertas A4, sedangkan transkrip nilainya boleh A4 atau F4. Jadi kalau transkrip sekolah Anda F4, mapnya juga harus F4 supaya ujung kertas tidak tertekuk.</p>
<p>Kampus punya aturan kertasnya sendiri. Untuk map ijazah wisuda, ukur dulu satu lembar ijazah aslinya, lalu kirim angkanya ke kami. Kalau ragu, baca <a href="/blog/ukuran-map-folio-f4-a4/">panduan ukuran map Folio, F4, dan A4</a>.</p>
</div>
</div></section>

<section class="ij-sec"><div class="ij-in ij-dua">
<div>
<h2>Yang perlu disiapkan sebelum memesan</h2>
<p>Pembuatannya 5–14 hari kerja setelah desain disetujui dan DP masuk. Sebelum menyetujui desain, periksa lagi ukuran dan ejaan nama sekolahnya, karena setelah itu map langsung kami produksi.</p>
<p>Pesanan ke Jabodetabek bebas ongkir, dan untuk kota lain ongkirnya kami hitung di penawaran.</p>
</div>
<dl class="ij-siap">
<div><dt>Logo sekolah</dt><dd>JPG atau PNG sudah cukup, asalkan tidak pecah. PDF dan CDR lebih bagus.</dd></div>
<div><dt>Jumlah siswa yang lulus</dt><dd>Tambahkan cadangan kalau perlu. Minimal 50 pcs per warna.</dd></div>
<div><dt>Ukuran kertas</dt><dd>Ukur ijazah dan transkripnya.</dd></div>
<div><dt>Tanggal dipakai</dt><dd>Sebutkan kapan map harus sudah sampai di sekolah.</dd></div>
</dl>
</div></section>

<section class="ij-sec ij-band"><div class="ij-in">
<h2>Pertanyaan yang sering ditanyakan</h2>
<div class="ij-faq">${faq}</div>
</div></section>

<section class="ij-tutup"><div class="ij-in">
<div>
<h2>Belum punya desain? Kirim logonya saja</h2>
<p>Sebutkan warna sekolah dan jumlahnya, nanti kami yang menyusun tampilannya. Kalau sekalian memesan <a href="/raporsekolah/">sampul raport</a>, desain yang sama bisa dipakai lagi. Cara menyimpan ijazah di rumah ada di artikel <a href="/blog/apakah-ijazah-boleh-dilaminating/">apakah ijazah boleh dilaminating</a>.</p>
</div>
${wa('Halo Agatha Felix, kami belum punya desain map ijazah. Saya kirim logo sekolahnya, mohon dibuatkan mockup.', 'Minta mockup gratis', 'landing')}
</div></section>
<script>${SCRIPT}</script>`;
}

export const mapIjazahCss = `
main{padding:0}
.ij-in{max-width:1180px;margin:0 auto;padding:0 20px;width:100%}
.ij-sec{padding:64px 0}
.ij-band{background:#FBEFDD}
.ij-sec h2,.ij-tutup h2{font-size:clamp(27px,3.6vw,40px);line-height:1.12;margin:0}
.ij-hero{background:#F5D920;border-bottom:2px solid var(--ink)}
.ij-hero .ij-in{padding-right:0;padding-left:0}
.ij-copy{padding:22px 20px 32px}
.ij-hero h1{font-size:clamp(37px,5.3vw,68px);line-height:1.02;letter-spacing:-.03em}
.ij-hero .lead{margin-top:16px;max-width:31em;color:var(--ink)}
.ij-hero .crumb a,.ij-hero .crumb,.ij-tutup a:not(.btn-wa),.ij-act>a:not(.btn-wa){color:var(--ink)}
.ij-act{display:flex;flex-wrap:wrap;align-items:center;gap:8px 22px;margin-top:24px}
.ij-act>a:not(.btn-wa){display:inline-flex;align-items:center;min-height:44px;font-weight:700}
.ij-hero .btn-wa,.ij-tutup .btn-wa{min-height:54px;font-size:18px;padding:12px 28px;box-shadow:0 4px 0 var(--ink)}
.ij-hero .btn-wa:active,.ij-tutup .btn-wa:active{box-shadow:0 1px 0 var(--ink)}
.ij-film{position:relative;background:#F5EFE8;border-top:2px solid var(--ink);overflow:hidden}
.ij-film img,.ij-film video{display:block;width:100%;height:auto;aspect-ratio:1;object-fit:cover}
.ij-film video{position:absolute;top:0;left:0;opacity:0}
.ij-film.main video{opacity:1}
.ij-cap{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0 16px;padding:0 20px 8px}
.ij-cap p{margin:0;font-size:14px;line-height:1.4;color:var(--ink)}
.ij-cap button{min-height:44px;padding:0;border:0;background:none;color:var(--ink);font:700 14px/1.3 var(--fb);text-decoration:underline;text-underline-offset:3px;cursor:pointer}
.ij-coba{display:grid;gap:26px}
.ij-coba>*{min-width:0}
.ij-pratinjau{display:flex;justify-content:center;align-items:center;padding:6px 0}
.sampul{position:relative;width:min(214px,58vw);aspect-ratio:590/888;container-type:inline-size;border-radius:2.5% / 1.7%;background:url(${IMG}tekstur.webp) center/100% 100%,var(--c);background-blend-mode:hard-light;box-shadow:0 2px 3px rgba(43,42,40,.3),0 22px 34px -8px rgba(70,45,20,.42);transition:background-color .25s}
.benang{position:absolute;inset:0;width:100%;height:100%;opacity:0}
.benang rect{fill:none;stroke:var(--b,#E2C164);stroke-width:3.4;stroke-dasharray:13 6;stroke-linecap:round}
.jahit .benang{opacity:1}
.siku{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.tanpa-siku .siku{display:none}
.cetak{position:absolute;inset:0;font-family:Georgia,"Times New Roman",serif;text-align:center;color:var(--t)}
.cetak>*{position:absolute;left:12%;right:12%}
.cetak b{text-transform:uppercase;background:linear-gradient(115deg,color-mix(in srgb,var(--t) 78%,#000) 0%,color-mix(in srgb,var(--t) 62%,#fff) 45%,var(--t) 62%,color-mix(in srgb,var(--t) 82%,#000) 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.cetak .nama{top:9%;height:11%;display:flex;align-items:center;justify-content:center;font-size:5.4cqw;line-height:1.2;overflow-wrap:anywhere}
.cetak .judul{top:21.500%;font-size:13cqw;line-height:1;letter-spacing:.01em}
.cetak .logo{top:37%;left:50%;right:auto;width:31cqw;height:31cqw;margin-left:-15.500cqw;display:grid;place-items:center;padding:0 5cqw;border:.7cqw dashed currentColor;border-radius:50%;font:600 4.4cqw/1.25 var(--fb)}
.cetak .isi{top:66%;left:14%;right:auto;text-align:left;font-size:4.2cqw;line-height:1.75}
.ij-kepala p{margin-top:12px}
.ij-atur fieldset{border:0;padding:0;margin:24px 0 0;min-width:0}
.ij-atur fieldset:first-child{margin-top:0}
.ij-atur legend,.isian label{padding:0;font:700 16px/1.3 var(--fb);color:var(--ink)}
.warna{display:grid;grid-template-columns:repeat(auto-fill,minmax(68px,1fr));gap:10px 4px;margin-top:10px;max-width:560px}
.ij-atur input[type=radio]{position:absolute;opacity:0;width:1px;height:1px}
.w,.k{position:relative;cursor:pointer}
.w span{display:flex;flex-direction:column;align-items:center;gap:6px;font-size:14px;line-height:1.2;color:var(--ink)}
.w i{width:46px;height:46px;border-radius:50%;border:2px solid var(--ink)}
.w input:checked+span{font-weight:700}
.w input:checked+span i{box-shadow:0 0 0 3px var(--paper),0 0 0 6px var(--ink)}
.tombol{display:flex;flex-wrap:wrap;gap:10px;margin-top:10px}
.k span{display:inline-flex;align-items:center;gap:8px;min-height:46px;padding:0 18px;border:2px solid var(--ink);border-radius:999px;background:#fff;color:var(--ink);font-weight:700;font-size:15px}
.k i{width:18px;height:18px;border-radius:50%;border:1.500px solid var(--ink)}
.k input:checked+span{background:var(--ink);color:#fff}
.k input:checked+span i{border-color:#fff}
.ij-atur input[type=radio]:focus-visible+span{outline:3px solid var(--orange);outline-offset:3px;border-radius:12px}
.k input:focus-visible+span{border-radius:999px}
.cek{display:inline-flex;align-items:center;gap:10px;min-height:44px;margin-top:8px;color:var(--ink);font-size:16px;cursor:pointer}
.cek input{width:22px;height:22px;margin:0;accent-color:var(--ink)}
.catatan{margin:10px 0 0;font-size:15px;color:var(--ink)}
.catatan:empty{display:none}
.isian{margin:24px 0 26px}
.isian input{display:block;width:100%;max-width:420px;min-height:50px;margin-top:10px;padding:0 16px;border:2px solid var(--ink);border-radius:12px;background:#fff;color:var(--ink);font:500 16px/1.3 var(--fb)}
.isian input::placeholder{color:#6E675C}
.ij-contoh{display:grid;gap:36px;margin:26px 0 30px}
.ij-contoh figure,.ij-detail figure{margin:0}
.ij-contoh figure a,.ij-contoh img{width:100%;max-height:none}
.ij-contoh h3{margin-top:18px;font-size:22px}
.ij-contoh p{margin-top:6px}
.ij-dua{display:grid;gap:34px}
.ij-dua>*{min-width:0}
.ij-detail{display:grid;gap:22px;align-content:start}
.ij-detail figure a,.ij-detail img{width:100%}
.ij-detail img{aspect-ratio:16/10;object-fit:cover}
.ij-ukuran svg{width:min(300px,82vw);height:auto;font:500 13px var(--fb);fill:var(--ink)}
.ij-ukuran svg rect{stroke:var(--ink);stroke-width:2;fill:#fff}
.ij-ukuran svg .f4,.ij-ukuran svg .sisa{fill:#F5D920}
.ij-ukuran svg path{fill:none;stroke:var(--ink);stroke-width:2}
.ij-ukuran svg .b{font:800 26px var(--fd)}
.ij-ukuran svg .s{font-size:16px}
.ij-ukuran svg{order:1}
.ij-siap{margin:0}
.ij-siap div{padding:16px 0;border-top:2px solid var(--ink)}
.ij-siap div:last-child{border-bottom:2px solid var(--ink)}
.ij-siap dt{font:800 20px/1.25 var(--fd);color:var(--ink)}
.ij-siap dd{margin:4px 0 0}
.ij-faq{display:grid;gap:26px;margin-top:26px}
.ij-faq h3{line-height:1.3}
.ij-faq p{margin-top:6px}
.ij-tutup{background:#F5D920;border-top:2px solid var(--ink);padding:56px 0 60px}
.ij-tutup p{color:var(--ink)}
.ij-tutup .btn-wa{margin-top:26px}
.ij-tutup+script+footer,footer{margin-top:0}
@media (min-width:640px){
.ij-contoh{grid-template-columns:1fr 1fr}
.ij-faq{grid-template-columns:1fr 1fr;gap:30px 48px}
.ij-detail{grid-template-columns:1fr 1fr}
}
@media (min-width:900px){
.ij-sec{padding:92px 0}
.ij-hero .ij-in{max-width:none;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,48vw);min-height:min(620px,calc(100vh - 72px))}
.ij-copy{padding:36px 48px 48px max(28px,calc((100vw - 1040px)/2 + 20px));display:flex;flex-direction:column;justify-content:center}
.ij-copy .crumb{margin-bottom:22px}
.ij-film{border-top:0;border-left:2px solid var(--ink);display:grid}
.ij-film img{position:absolute;inset:0;height:100%;aspect-ratio:auto}
.ij-film video{height:100%;aspect-ratio:auto}
.ij-cap{position:absolute;left:0;right:0;bottom:0;padding:0 28px 14px}
.ij-in{max-width:1040px}
.ij-coba{grid-template-columns:minmax(0,5fr) minmax(0,6fr);grid-template-areas:"p k" "p a";gap:26px 64px}
.ij-pratinjau{grid-area:p}.ij-kepala{grid-area:k;align-self:end}.ij-atur{grid-area:a}
.sampul{width:min(400px,100%)}
.ij-dua{grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:64px;align-items:center}
.ij-ukuran{grid-template-columns:minmax(0,4fr) minmax(0,7fr)}
.ij-ukuran svg{order:0;width:100%;max-width:340px;justify-self:center}
.ij-detail{grid-template-columns:1fr}
.ij-contoh{gap:48px}
.ij-tutup .ij-in{display:flex;align-items:center;justify-content:space-between;gap:48px}
.ij-tutup .btn-wa{margin-top:0;flex-shrink:0}
}
@media (prefers-reduced-motion:reduce){.sampul{transition:none}}`;

const SCRIPT = `(function(){
var film=document.querySelector('.ij-film'),v=film.querySelector('video'),tb=film.querySelector('button');
function putar(){if(!v.src)v.src=v.canPlayType('video/webm; codecs="vp9"')==='probably'?v.dataset.webm:v.dataset.mp4;v.currentTime=0;var p=v.play();if(p)p.catch(function(){film.classList.remove('main');});}
v.addEventListener('playing',function(){film.classList.add('main');});
v.addEventListener('ended',function(){film.classList.remove('main');});
tb.hidden=false;tb.addEventListener('click',putar);
var hemat=navigator.connection&&navigator.connection.saveData;
if(!hemat&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){
var mulai=function(){setTimeout(function(){var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){io.disconnect();putar();}},{threshold:.55});io.observe(film);},900);};
if(document.readyState==='complete')mulai();else addEventListener('load',mulai);}
var f=document.querySelector('.ij-atur'),s=document.querySelector('.sampul'),wa=f.querySelector('.btn-wa'),cat=f.querySelector('.catatan'),nm=document.getElementById('ij-nama'),cn=s.querySelector('.nama');
function pilih(n){return f.querySelector('input[name='+n+']:checked');}
function lum(h){var n=parseInt(h.slice(1),16);return [n>>16,n>>8&255,n&255].map(function(x){x/=255;return x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4);}).reduce(function(a,x,i){return a+x*[.2126,.7152,.0722][i];},0);}
function kontras(a,b){a=lum(a);b=lum(b);return (Math.max(a,b)+.05)/(Math.min(a,b)+.05);}
function ubah(){
var w=pilih('sampul'),p=pilih('poly'),m=pilih('model').value,k=f.querySelector('input[name=siku]').checked,n=nm.value.replace(/\\s+/g,' ').trim();
s.style.setProperty('--c',w.dataset.hex);s.style.setProperty('--t',p.dataset.hex);s.style.setProperty('--b',w.value==='Kuning'?'#2B2A28':'#E2C164');
s.classList.toggle('jahit',m==='Jahit');s.classList.toggle('tanpa-siku',!k);cn.textContent=n||'Nama Sekolah Anda';
var baik=[].filter.call(f.querySelectorAll('input[name=poly]'),function(x){return kontras(w.dataset.hex,x.dataset.hex)>=1.5;}).map(function(x){return x.value;});
cat.textContent=kontras(w.dataset.hex,p.dataset.hex)<1.5?p.value+' kurang terbaca di sampul '+w.value.toLowerCase()+'. Coba '+baik.join(' atau ').toLowerCase()+'.':'';
s.setAttribute('aria-label','Pratinjau sampul map ijazah '+w.value.toLowerCase()+', logo dan tulisan '+p.value.toLowerCase()+', model '+m.toLowerCase()+(k?', dengan siku logam':''));
var t='Halo Agatha Felix, saya mau pesan map ijazah custom.\\n- Model: '+m+'\\n- Warna sampul: '+w.value+'\\n- Warna logo dan tulisan: '+p.value+'\\n- Siku logam: '+(k?'Ya':'Tidak')+(n?'\\n- Nama sekolah: '+n:'')+'\\nLogo sekolah saya kirim di chat ini. Mohon harga dan mockup-nya.';
wa.href=wa.href.split('?')[0]+'?text='+encodeURIComponent(t);}
f.addEventListener('change',ubah);nm.addEventListener('input',ubah);ubah();
})();`;
