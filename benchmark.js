// benchmark.js
const fs = require('fs');
const path = require('path');
const dataSmall = require('./data/applicants-small');
const dataMedium = require('./data/applicants-medium');
const dataLarge = require('./data/applicants-large');
const { solveNaiveRecursive } = require('./src/naive');
const { solveMemoization } = require('./src/memoization');

const SKENARIO = [
  { label: 'Kecil', ...dataSmall },
  { label: 'Sedang', ...dataMedium },
  { label: 'Besar', ...dataLarge },
];

const BATAS_MAKS_NAIVE = 22;

function jalankanBenchmark() {
  const baris = [];

  for (const skenario of SKENARIO) {
    const { applicants, budget, label } = skenario;
    const n = applicants.length;

    console.log(`\n>>> Menguji skenario ${label} (${n} mahasiswa, anggaran: ${budget})`);

    let hasilNaive = null;
    if (n <= BATAS_MAKS_NAIVE) {
      hasilNaive = solveNaiveRecursive(applicants, budget);
    } else {
      console.log(`    Naive DILEWATI (n=${n} > ${BATAS_MAKS_NAIVE})`);
    }

    const hasilMemo = solveMemoization(applicants, budget);

    baris.push({
      skenario: label,
      n,
      waktuNaif: hasilNaive ? hasilNaive.executionTimeMs.toFixed(3) : 'DILEWATI',
      waktuMemo: hasilMemo.executionTimeMs.toFixed(3),
      callNaif: hasilNaive ? hasilNaive.calls : '-',
      callMemo: hasilMemo.calls,
      memoSize: hasilMemo.memoSize,
      skorSama: hasilNaive ? (hasilNaive.maxScore === hasilMemo.maxScore ? 'YA' : 'BEDA!') : 'N/A',
    });
  }

  console.log('\nTABEL HASIL PENGUJIAN');
  console.table(baris);

  const folderHasil = path.join(__dirname, 'results');
  if (!fs.existsSync(folderHasil)) {
    fs.mkdirSync(folderHasil);
  }

  let markdown = '# Hasil Benchmark\n\n';
  markdown += `Digenerate otomatis dari \`benchmark.js\` pada ${new Date().toLocaleString('id-ID')}\n\n`;
  markdown += '| Skenario | Jumlah Data | Waktu Naif (ms) | Waktu Memo (ms) | Call Naif | Call Memo | Jumlah State Memo | Skor Sama? |\n';
  markdown += '|---|---|---|---|---|---|---|---|\n';
  baris.forEach((b) => {
    markdown += `| ${b.skenario} | ${b.n} | ${b.waktuNaif} | ${b.waktuMemo} | ${b.callNaif} | ${b.callMemo} | ${b.memoSize} | ${b.skorSama} |\n`;
  });
  markdown += `\nCatatan: versi naive dilewati untuk n > ${BATAS_MAKS_NAIVE} karena kompleksitas O(2^n) membuat waktu eksekusi tidak realistis.\n`;

  fs.writeFileSync(path.join(folderHasil, 'benchmark.md'), markdown);
  console.log('\nHasil juga disimpan ke results/benchmark.md');
}

jalankanBenchmark();