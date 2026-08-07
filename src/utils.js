// src/utils.js
// Fungsi bantu: generator data acak, format angka, cetak hasil ke console

const DAFTAR_KATEGORI = ['Akademik', 'Non-Akademik', 'Ekonomi', 'Prestasi'];

// Daftar nama yang dipakai untuk data yang di-generate (medium & large)
const DAFTAR_NAMA = [
  'Rangga Saputra', 'Siti Nurhaliza', 'Made Wirawan', 'Putri Handayani',
  'Yusuf Ramadhan', 'Dewi Anggraini', 'Fajar Nugroho', 'Hana Marlina',
  'Bayu Kurniawan', 'Ratna Sari', 'Arif Setiawan', 'Nadia Puspita',
  'Rizky Pratama', 'Indah Permatasari', 'Doni Firmansyah', 'Lestari Wulandari',
  'Adi Nugraha', 'Fitri Rahmawati', 'Eko Prasetyo', 'Wulan Anggita',
  'Hendra Gunawan', 'Melati Kusuma', 'Agus Santoso', 'Cindy Amelia',
  'Rudi Hartono', 'Sri Wahyuni', 'Teguh Iman', 'Devi Oktaviani',
  'Bagas Wicaksono', 'Yulia Anggraeni',
];

// Pembangkit angka acak "seeded" -> hasilnya konsisten tiap dijalankan ulang
function buatRandomGenerator(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Membuat n data pelamar secara acak (reproducible dengan seed yang sama)
function generateStudents(jumlah, seed = 42) {
  const acak = buatRandomGenerator(seed);
  const pelamar = [];
  for (let i = 1; i <= jumlah; i++) {
    const dana = (Math.floor(acak() * 15) + 2) * 500000; // 1jt - 8jt
    const skor = Math.floor(acak() * 10) + 1; // 1 - 10
    const kategori = DAFTAR_KATEGORI[Math.floor(acak() * DAFTAR_KATEGORI.length)];
    const nama = DAFTAR_NAMA[(i - 1) % DAFTAR_NAMA.length];
    pelamar.push({ id: i, nama, dana, skor, kategori });
  }
  return pelamar;
}

// Anggaran default = 40% dari total kebutuhan dana seluruh pelamar
function defaultBudgetFor(pelamar, rasio = 0.4) {
  const total = pelamar.reduce((jumlah, p) => jumlah + p.dana, 0);
  return Math.round((total * rasio) / 500000) * 500000;
}

function ubahKeRupiah(angka) {
  return 'Rp' + angka.toLocaleString('id-ID');
}

function ubahKeId(id) {
  return 'M' + String(id).padStart(3, '0');
}

function tampilkanHasil(hasil, anggaran) {
  const totalTerpakai = hasil.selected.reduce((jumlah, p) => jumlah + p.dana, 0);
  const sisaAnggaran = anggaran - totalTerpakai;
  const judul = hasil.method === 'Rekursi dengan Memoization'
    ? 'HASIL REKURSI DENGAN MEMOIZATION'
    : 'HASIL REKURSI TANPA MEMOIZATION';

  console.log('='.repeat(50));
  console.log(judul);
  console.log('='.repeat(50));
  console.log('Anggaran tersedia      :', ubahKeRupiah(anggaran));
  console.log('Total beasiswa          :', ubahKeRupiah(totalTerpakai));
  console.log('Sisa anggaran           :', ubahKeRupiah(sisaAnggaran));
  console.log('Skor prioritas maksimum :', hasil.maxScore);
  console.log('Jumlah penerima         :', hasil.selected.length);
  console.log('Jumlah pemanggilan DP   :', hasil.calls);
  console.log('Waktu eksekusi          :', hasil.executionTimeMs.toFixed(4), 'ms');
  if (hasil.memoSize !== undefined) {
    console.log('Jumlah state memo       :', hasil.memoSize);
  }
  if (hasil.cacheHits !== undefined) {
    console.log('Jumlah cache hit        :', hasil.cacheHits);
  }
  console.log('');
  console.log('Mahasiswa terpilih:');
  hasil.selected.forEach((p, i) => {
    console.log(`${i + 1}. ${ubahKeId(p.id)} - ${p.nama}`);
    console.log('   Kategori :', p.kategori);
    console.log('   Beasiswa :', ubahKeRupiah(p.dana));
    console.log('   Prioritas:', p.skor);
  });
  console.log('');
}

module.exports = {
  generateStudents,
  defaultBudgetFor,
  formatRupiah: ubahKeRupiah,
  formatId: ubahKeId,
  printResult: tampilkanHasil,
};