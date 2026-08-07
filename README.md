# Optimasi Pemilihan Penerima Beasiswa - Dynamic Programming

Tugas Kelompok - Algoritma Pemrograman Lanjut
Implementasi 0/1 Knapsack Problem: rekursi tanpa memoization vs rekursi dengan memoization (top-down DP).

## Anggota Kelompok

- Ajeng Sumawi Citra - 0243001007
- Sylva Aulia - 0243001006

## Deskripsi Masalah

Universitas memiliki anggaran terbatas untuk memberikan beasiswa. Setiap calon
penerima memiliki kebutuhan dana dan skor prioritas berbeda. Program ini mencari
kombinasi mahasiswa yang bisa dibiayai tanpa melebihi anggaran, dengan total skor
prioritas semaksimal mungkin. Setiap mahasiswa hanya bisa dipilih utuh (tidak bisa
menerima beasiswa sebagian) - ini adalah variasi dari 0/1 Knapsack Problem.

## Struktur Proyek

tugas-dp-beasiswa/
- src/
  - data.js (data contoh + generator data uji)
  - naiveRecursive.js (versi A: rekursi murni tanpa memoization)
  - memoization.js (versi B: top-down DP dengan Map)
  - reconstruction.js (fungsi rekonstruksi daftar penerima, dipakai bersama)
  - utils.js (fungsi bantu: format angka, cetak hasil)
- results/
  - benchmark.md (hasil pengujian performa, auto-generated)
- index.js (program utama, dataset contoh)
- benchmark.js (pengujian performa berbagai ukuran data)
- package.json
- README.md

## Cara Menjalankan

Butuh Node.js v14 ke atas.

Jalankan program utama (dataset contoh):
node index.js

Jalankan pengujian performa (data kecil, sedang, besar):
node benchmark.js

## Ringkasan Algoritma

State: (index, remainingBudget) - index adalah posisi mahasiswa yang sedang
dipertimbangkan, remainingBudget adalah sisa anggaran.

Base case: index === n (semua calon sudah diproses), skor tambahan 0.

Transisi: setiap state punya 2 pilihan - mahasiswa index di-skip, atau diambil
(jika dananya muat). Ambil nilai maksimum dari keduanya.

Memoization key: gabungan index dan remainingBudget, karena skor maksimum dari
suatu titik tergantung juga pada sisa anggaran, bukan cuma posisi index-nya.

Rekonstruksi: dilakukan dengan membandingkan solve(index, budget) vs
solve(index+1, budget) - jika sama, mahasiswa itu tidak diambil; jika beda,
berarti diambil.

## Hasil Pengujian

Lihat file results/benchmark.md untuk tabel perbandingan performa di berbagai
ukuran data.

## Ketentuan Akademik

Implementasi ini dikerjakan sendiri oleh kelompok. Penggunaan AI sebagai
alat bantu belajar dan debugging, bukan untuk menghasilkan tugas tanpa pemahaman.
Seluruh anggota kelompok memahami implementasi yang dikumpulkan.