# Animasi cetak poly di /map-ijazah/

Sumber untuk `project/assets/map-ijazah/`. Tidak ikut `npm run build`; hasil jadinya sudah disimpan di sana.
Animasinya React biasa yang dipotret per frame dengan Playwright, tanpa Remotion, jadi tidak perlu lisensi.

1. `pip install opencv-python-headless numpy`, lalu `mkdir -p public && python lapisan.py && python tekstur.py`
2. `node render.cjs` menulis 168 frame PNG ke `out/` (perlu `playwright`)
3. Ubah frame jadi mp4 dan webm 800x800, 30 fps, dengan ffmpeg. Frame 0 menjadi `cetak-poly-*.webp`.

Frame pertama dan terakhir sama dengan foto aslinya, supaya gambar tidak melompat saat video mulai dan selesai.
