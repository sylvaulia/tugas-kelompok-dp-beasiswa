// index.js
const dataSmall = require('./data/applicants-small');
const dataMedium = require('./data/applicants-medium');
const dataLarge = require('./data/applicants-large');
const { solveNaiveRecursive } = require('./src/naive');
const { solveMemoization } = require('./src/memoization');
const { printResult } = require('./src/utils');

function jalankanDemo(label, dataset) {
  const { applicants, budget } = dataset;
  const n = applicants.length;

  console.log('\n' + '#'.repeat(50));
  console.log(`SKENARIO: ${label} (${n} mahasiswa)`);
  console.log('#'.repeat(50));
  console.log('Jumlah mahasiswa:', n);
  console.log('Budget:', budget);
  console.log('');

  const hasilNaive = solveNaiveRecursive(applicants, budget);
  printResult(hasilNaive, budget);

  const hasilMemo = solveMemoization(applicants, budget);
  printResult(hasilMemo, budget);
}

jalankanDemo('Data Kecil', dataSmall);
jalankanDemo('Data Sedang', dataMedium);
jalankanDemo('Data Besar', dataLarge);