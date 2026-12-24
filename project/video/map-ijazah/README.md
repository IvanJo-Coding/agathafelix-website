# Animasi cetak poly di /map-ijazah/

Sumber untuk `project/assets/map-ijazah/`. Tidak ikut `npm run build`; hasil jadinya sudah disimpan di sana.

1. `pip install opencv-python-headless numpy`, lalu `mkdir -p public && python lapisan.py && python tekstur.py`
2. `npm i remotion @remotion/cli react@18 react-dom@18`
3. `npx remotion render src/index.ts MapIjazah out/f --sequence --image-format=png`
4. Ubah frame jadi mp4 dan webm 800x800 dengan ffmpeg. Frame 0 menjadi `cetak-poly-*.webp`.

Frame pertama dan terakhir sama dengan foto aslinya, supaya gambar tidak melompat saat video mulai dan selesai.

Lisensi: Remotion gratis untuk perusahaan sampai 3 karyawan. Di atas itu perlu Company License (remotion.dev/license).
