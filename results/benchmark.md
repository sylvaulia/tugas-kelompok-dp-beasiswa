# Hasil Benchmark

Digenerate otomatis dari `benchmark.js` pada 6/8/2026, 12.40.05

| Skenario | Jumlah Data | Waktu Naif (ms) | Waktu Memo (ms) | Call Naif | Call Memo | Jumlah State Memo | Skor Sama? |
|---|---|---|---|---|---|---|---|
| Kecil | 8 | 0.072 | 0.159 | 1063 | 166 | 83 | YA |
| Sedang | 18 | 3.828 | 0.512 | 867863 | 1404 | 726 | YA |
| Besar | 28 | DILEWATI | 0.628 | - | 3753 | 1917 | N/A |

Catatan: versi naive dilewati untuk n > 22 karena kompleksitas O(2^n) membuat waktu eksekusi tidak realistis.
