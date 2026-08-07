// data/applicants-small.js
// Data kecil: 8 calon penerima beasiswa (skenario data kecil, 5-10 mahasiswa)

const applicantsSmall = [
  { id: 1, nama: 'Rangga Saputra',   dana: 5000000, skor: 8,  kategori: 'Akademik' },
  { id: 2, nama: 'Siti Nurhaliza',   dana: 3000000, skor: 5,  kategori: 'Ekonomi' },
  { id: 3, nama: 'Made Wirawan',     dana: 7000000, skor: 9,  kategori: 'Prestasi' },
  { id: 4, nama: 'Putri Handayani',  dana: 4000000, skor: 6,  kategori: 'Akademik' },
  { id: 5, nama: 'Yusuf Ramadhan',   dana: 2000000, skor: 4,  kategori: 'Non-Akademik' },
  { id: 6, nama: 'Dewi Anggraini',   dana: 6000000, skor: 7,  kategori: 'Ekonomi' },
  { id: 7, nama: 'Fajar Nugroho',    dana: 3500000, skor: 6,  kategori: 'Akademik' },
  { id: 8, nama: 'Hana Marlina',     dana: 1500000, skor: 3,  kategori: 'Non-Akademik' },
];

const budgetSmall = 15000000;

module.exports = { applicants: applicantsSmall, budget: budgetSmall };