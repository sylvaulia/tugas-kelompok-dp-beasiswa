// Versi A: Rekursi murni TANPA memoization

const { reconstructSelection } = require('./reconstruction');

function solveNaiveRecursive(pelamar, anggaran) {
  const totalPelamar = pelamar.length;
  const penghitungPanggilan = { jumlah: 0 };

  function hitungSkor(indeks, sisaAnggaran) {
    penghitungPanggilan.jumlah++;

    if (indeks === totalPelamar) return 0;

    // Opsi 1: pelamar ke-indeks TIDAK diambil
    const tanpaAmbil = hitungSkor(indeks + 1, sisaAnggaran);

    // Opsi 2: pelamar ke-indeks DIAMBIL (kalau dananya muat)
    let denganAmbil = -Infinity;
    if (pelamar[indeks].dana <= sisaAnggaran) {
      denganAmbil = pelamar[indeks].skor + hitungSkor(indeks + 1, sisaAnggaran - pelamar[indeks].dana);
    }

    return Math.max(tanpaAmbil, denganAmbil);
  }

  const waktuMulai = process.hrtime.bigint();
  const skorMaksimum = hitungSkor(0, anggaran);
  const waktuSelesai = process.hrtime.bigint();

  const terpilih = reconstructSelection(pelamar, hitungSkor, anggaran);

  const waktuEksekusiMs = Number(waktuSelesai - waktuMulai) / 1e6;

  return {
    method: 'Rekursi Tanpa Memoization',
    maxScore: skorMaksimum,
    selected: terpilih,
    calls: penghitungPanggilan.jumlah,
    executionTimeMs: waktuEksekusiMs,
  };
}

module.exports = { solveNaiveRecursive };