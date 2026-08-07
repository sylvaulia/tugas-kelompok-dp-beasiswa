// Fungsi rekonstruksi: dari hasil hitungSkor() yang sudah dihitung,
// cari tahu pelamar mana saja yang terpilih.
//
// Caranya: bandingkan hitungSkor(indeks, anggaran) dengan hitungSkor(indeks+1, anggaran).
// - Kalau nilainya SAMA -> pelamar indeks TIDAK diambil (di-skip)
// - Kalau nilainya BEDA -> pelamar indeks DIAMBIL

function reconstructSelection(pelamar, hitungSkor, anggaran) {
  const totalPelamar = pelamar.length;
  const hasilTerpilih = [];

  function telusuri(indeks, sisaAnggaran) {
    if (indeks === totalPelamar) return;

    const nilaiSekarang = hitungSkor(indeks, sisaAnggaran);
    const nilaiBerikutnya = hitungSkor(indeks + 1, sisaAnggaran);

    if (nilaiSekarang === nilaiBerikutnya) {
      telusuri(indeks + 1, sisaAnggaran);
    } else {
      hasilTerpilih.push(pelamar[indeks]);
      telusuri(indeks + 1, sisaAnggaran - pelamar[indeks].dana);
    }
  }

  telusuri(0, anggaran);
  return hasilTerpilih;
}

module.exports = { reconstructSelection };