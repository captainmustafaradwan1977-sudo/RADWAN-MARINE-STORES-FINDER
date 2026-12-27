const fs = require('node:fs');
const path = process.argv[2];
if (!path) throw new Error('Usage: node scripts/verify-private-catalogue.cjs <json-file>');
const rows = JSON.parse(fs.readFileSync(path, 'utf8'));
if (!Array.isArray(rows)) throw new Error('Catalogue bundle must be a JSON array.');
if (rows.length !== 24312) throw new Error('Expected exactly 24,312 OCR candidate rows; found ' + rows.length + '.');
const seen = new Set();
for (let i = 0; i < rows.length; i++) {
  const row = rows[i];
  if (!row || !/^\\d{6}$/.test(String(row.impa_code || ''))) throw new Error('Invalid six-digit IMPA code at row ' + (i + 1) + '.');
  if (!String(row.context || '').trim()) throw new Error('Missing context at row ' + (i + 1) + '.');
  if (String(row.verification_status || '').toUpperCase() !== 'UNVERIFIED_CANDIDATE') throw new Error('Candidate row has an unsafe verification status at row ' + (i + 1) + '.');
  const key = row.impa_code + '\\0' + row.context.toLocaleLowerCase();
  if (seen.has(key)) throw new Error('Duplicate code/context pair at row ' + (i + 1) + '.');
  seen.add(key);
}
process.stdout.write('Private catalogue candidate bundle validated: ' + rows.length + ' rows; all explicitly unverified.\\n');
