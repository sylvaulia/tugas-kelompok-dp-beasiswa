// Versi B: Top-down Dynamic Programming dengan Memoization (Map)

const { reconstructSelection } = require('./reconstruction');

function solveMemoization(pelamar, anggaran) {
  const totalPelamar = pelamar.length;
  const cache = new Map();
  const penghitungPanggilan = { jumlah: 0 };
  const penghitungCacheHit = { jumlah: 0 };

  function buatKunciCache(indeks, sisaAnggaran) {
    return indeks + ',' + sisaAnggaran;
  }

  function hitungSkor(indeks, sisaAnggaran) {
    penghitungPanggilan.jumlah++;

    if (indeks === totalPelamar) return 0;

    const kunci = buatKunciCache(indeks, sisaAnggaran);
    if (cache.has(kunci)) {
      penghitungCacheHit.jumlah++;
      return cache.get(kunci);
    }

    const tanpaAmbil = hitungSkor(indeks + 1, sisaAnggaran);

    let denganAmbil = -Infinity;
    if (pelamar[indeks].dana <= sisaAnggaran) {
      denganAmbil = pelamar[indeks].skor + hitungSkor(indeks + 1, sisaAnggaran - pelamar[indeks].dana);
    }

    const hasil = Math.max(tanpaAmbil, denganAmbil);
    cache.set(kunci, hasil);
    return hasil;
  }

  const waktuMulai = process.hrtime.bigint();
  const skorMaksimum = hitungSkor(0, anggaran);
  const waktuSelesai = process.hrtime.bigint();

  const terpilih = reconstructSelection(pelamar, hitungSkor, anggaran);

  const waktuEksekusiMs = Number(waktuSelesai - waktuMulai) / 1e6;

  return {
    method: 'Rekursi dengan Memoization',
    maxScore: skorMaksimum,
    selected: terpilih,
    calls: penghitungPanggilan.jumlah,
    executionTimeMs: waktuEksekusiMs,
    memoSize: cache.size,
    cacheHits: penghitungCacheHit.jumlah,
  };
}

module.exports = { solveMemoization };