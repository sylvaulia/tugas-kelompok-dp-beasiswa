// data/applicants-large.js
// Data besar: 28 calon penerima beasiswa (skenario data besar, 25-30 mahasiswa)
// Digenerate otomatis pakai generator random di src/utils.js

const { generateStudents, defaultBudgetFor } = require('../src/utils');

const applicantsLarge = generateStudents(28, 42);
const budgetLarge = defaultBudgetFor(applicantsLarge);

module.exports = { applicants: applicantsLarge, budget: budgetLarge };