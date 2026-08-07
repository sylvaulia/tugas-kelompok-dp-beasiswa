// data/applicants-medium.js
// Data sedang: 18 calon penerima beasiswa (skenario data sedang, 15-20 mahasiswa)
// Digenerate otomatis pakai generator random di src/utils.js

const { generateStudents, defaultBudgetFor } = require('../src/utils');

const applicantsMedium = generateStudents(18, 42);
const budgetMedium = defaultBudgetFor(applicantsMedium);

module.exports = { applicants: applicantsMedium, budget: budgetMedium };