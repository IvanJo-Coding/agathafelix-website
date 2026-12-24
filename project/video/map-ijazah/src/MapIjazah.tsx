import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame} from './frame.jsx';

// Foto asli map ijazah Al-Azhar Kelapa Gading, dipisah per lapisan. Frame
// pertama dan terakhir sama dengan fotonya, jadi poster halaman tidak melompat.
const W = 1090;
const H = 1091;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const halus = Easing.bezier(0.22, 1, 0.36, 1);
const masukKeluar = Easing.bezier(0.65, 0, 0.35, 1);

const Lapis: React.FC<{src: string; style?: React.CSSProperties}> = ({src, style}) => (
  <Img src={staticFile(src)} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, ...style}} />
);

// Tiap warna punya jarak geser sendiri sampai tersembunyi di balik map navy.
const WARNA = [
  {src: 'merah.png', geser: 246, tutup: 12, buka: 128},
  {src: 'kuning.png', geser: 170, tutup: 15, buka: 124},
  {src: 'ungu.png', geser: 114, tutup: 18, buka: 120},
  {src: 'biru.png', geser: 58, tutup: 21, buka: 116},
];

export const MapIjazah: React.FC = () => {
  const f = useCurrentFrame();
  const geserWarna = (w: (typeof WARNA)[number]) =>
    interpolate(f, [w.tutup, w.tutup + 18, w.buka, w.buka + 24], [0, w.geser, w.geser, 0], {...clamp, easing: [masukKeluar, Easing.linear, halus]});
  const tekan = interpolate(f, [60, 64, 70, 78], [0, 1, 1, 0], {...clamp, easing: masukKeluar});
  const tengah = interpolate(f, [14, 40, 112, 142], [0, 1, 1, 0], {...clamp, easing: [masukKeluar, Easing.linear, masukKeluar]});
  const filmY = f < 74
    ? interpolate(f, [40, 58], [-1000, 0], {...clamp, easing: halus})
    : interpolate(f, [78, 100], [0, -1000], {...clamp, easing: masukKeluar});
  const kilau = interpolate(f, [94, 118], [-45, 145], clamp);

  return (
    <AbsoluteFill style={{backgroundColor: '#F5EFE8', overflow: 'hidden'}}>
      <div style={{position: 'absolute', width: W, height: H, left: -5, top: -5.5, scale: String(1 + 0.05 * tengah), translate: `${-150 * tengah}px 0px`, transformOrigin: '697px 560px'}}>
        <Lapis src="bg.png" style={{scale: '3 1'}} />
        <Lapis src="bayang-kiri.png" style={{translate: `${geserWarna(WARNA[0]) * 0.97}px 0px`}} />
        <Lapis src="bayang-kanan.png" />
        {WARNA.map((w) => <Lapis key={w.src} src={w.src} style={{translate: `${geserWarna(w)}px 0px`, scale: `1 ${1 - 0.03 * (geserWarna(w) / w.geser)}`}} />)}
        <div style={{position: 'absolute', inset: 0, scale: String(1 - 0.014 * tekan), transformOrigin: '697px 560px'}}>
          <Lapis src="navy.png" />
          <Lapis src="foil.png" style={{opacity: f < 60 ? interpolate(f, [22, 36], [1, 0], clamp) : 1}} />
          <div style={{position: 'absolute', inset: 0, WebkitMaskImage: `url(${staticFile('foil.png')})`, WebkitMaskSize: `${W}px ${H}px`, opacity: f > 90 && f < 122 ? 1 : 0,
            background: `linear-gradient(105deg, transparent ${kilau - 14}%, rgba(255,250,225,.95) ${kilau}%, transparent ${kilau + 14}%)`}} />
          <Img src={staticFile(f < 70 ? 'film.png' : 'film-bekas.png')}
            style={{position: 'absolute', left: 474, top: 912 - 1900, width: 450, height: 1900, opacity: f > 39 && f < 101 ? 1 : 0, translate: `0px ${filmY}px`,
              filter: `brightness(${1 + 0.16 * tekan}) drop-shadow(0 ${10 - 8 * tekan}px ${14 - 10 * tekan}px rgba(20,24,34,.45))`}} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
