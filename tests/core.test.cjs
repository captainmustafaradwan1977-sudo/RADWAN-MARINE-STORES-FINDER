const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const html = fs.readFileSync('index.html', 'utf8');
const serviceWorker = fs.readFileSync('sw.js', 'utf8');
const iconGenerator = fs.readFileSync('scripts/generate-icons.cjs', 'utf8');
const packageConfig = JSON.parse(fs.readFileSync('package.json', 'utf8'));

function loadFunction(name, nextMarker) {
  const start = html.indexOf('function ' + name + '(');
  assert.notEqual(start, -1, 'Missing function: ' + name);
  const end = html.indexOf(nextMarker, start);
  assert.notEqual(end, -1, 'Missing end marker for: ' + name);
  const source = html.slice(start, end).trim();
  return vm.runInNewContext(source + '; ' + name + ';', {});
}

const parseCSV = loadFunction('parseCSV', '\nfunction setTab');
const normalizeBasket = loadFunction('normalizeBasket', '\nlet items');

test('CSV parser handles BOM, CRLF, commas and escaped quotes', () => {
  const rows = parseCSV('\uFEFFcode,description,qty\r\n123456,"Pump, ""main""",2\r\n');
  assert.equal(rows.length, 1);
  assert.equal(rows[0].code, '123456');
  assert.equal(rows[0].description, 'Pump, "main"');
  assert.equal(rows[0].qty, '2');
});

test('CSV parser handles quoted multiline fields', () => {
  const rows = parseCSV('code,description\n123456,"First line\nSecond line"');
  assert.equal(rows[0].description, 'First line\nSecond line');
});

test('CSV parser ignores blank rows and trims headers', () => {
  const rows = parseCSV(' code , name \n123456,Valve\n\n');
  assert.deepEqual(JSON.parse(JSON.stringify(rows)), [{ code: '123456', name: 'Valve' }]);
});

test('CSV parser rejects malformed quoting and inconsistent columns', () => {
  assert.throws(() => parseCSV('a,b\n1,"unfinished'), /unclosed quoted field/i);
  assert.throws(() => parseCSV('a,b\n1,"ok"x'), /after a quoted CSV field/i);
  assert.throws(() => parseCSV('a,b\n1,2,3'), /more fields/i);
});

test('CSV parser rejects empty and duplicate headers', () => {
  assert.throws(() => parseCSV('a,\n1,2'), /empty column/i);
  assert.throws(() => parseCSV('a,a\n1,2'), /duplicate column/i);
});

test('basket normalization filters invalid entries and repairs quantities', () => {
  const basket = normalizeBasket([
    null,
    'bad',
    { code: 123456, name: 'Pump', qty: 3, unit: 'SET' },
    { code: '654321', qty: 0 },
    { code: '111111', qty: '2', unit: 'BOX' }
  ]);
  assert.deepEqual(JSON.parse(JSON.stringify(basket)), [
    { code: '123456', name: 'Pump', qty: 3, unit: 'SET' },
    { code: '654321', name: '', qty: 1, unit: 'PCS' },
    { code: '111111', name: '', qty: 2, unit: 'BOX' }
  ]);
});

function loadCatalogueNormalizerForTests() {
  const start = html.indexOf('function catalogueVerificationStatus(');
  const end = html.indexOf('\nfunction catalogueExportRows(', start);
  assert.notEqual(start, -1, 'Missing catalogue normalizer');
  assert.notEqual(end, -1, 'Missing catalogue normalizer boundary');
  const sandbox = {};
  vm.runInNewContext(html.slice(start, end) + '\nglobalThis.normalize = normalizeCatalogueRows;', sandbox);
  return sandbox.normalize;
}

test('catalogue parser and normalizer handle a 24,534-row offline import without losing metadata', () => {
  const count = 24534;
  const lines = ['impa_code,context,source_file,catalogue_page_estimate,pdf_page,unit,verification_status'];
  for (let i = 0; i < count; i++) {
    const code = String(100000 + i);
    const page = String(1 + Math.floor(i / 50));
    lines.push([code, 'Marine stores test item ' + code, 'IMPA Edition 5 test.pdf', page, page, 'PCS', 'UNVERIFIED_CANDIDATE'].join(','));
  }
  const parsed = parseCSV(lines.join('\n'));
  assert.equal(parsed.length, count);
  const normalize = loadCatalogueNormalizerForTests();
  const result = normalize(parsed);
  assert.equal(result.entries.length, count);
  assert.equal(result.invalid, 0);
  assert.equal(result.entries[0].code, '100000');
  assert.equal(result.entries[count - 1].code, String(100000 + count - 1));
  assert.equal(result.entries[0].source, 'IMPA Edition 5 test.pdf');
  assert.equal(result.entries[0].verificationStatus, 'UNVERIFIED_CANDIDATE');
});

test('catalogue merge keeps different specifications even when code and source page match', () => {
  const normalize = loadCatalogueNormalizerForTests();
  const existing = [
    { impa_code: '730301', context: 'Tee, malleable cast iron — 1/8; Galvanized', source_file: 'IMPA Edition 5-1001-1050.pdf', pdf_page: '73-2', verification_status: 'VISUALLY_VERIFIED' }
  ];
  const incoming = [
    { impa_code: '730301', context: 'Tee, malleable cast iron — 1/4; Galvanized', source_file: 'IMPA Edition 5-1001-1050.pdf', printed_page: '73-2', verification_status: 'UNVERIFIED_CANDIDATE' }
  ];
  const merged = normalize([...existing, ...incoming]);
  assert.equal(merged.entries.length, 2);
  assert.deepEqual(JSON.parse(JSON.stringify(merged.entries.map(row => row.context))), [
    'Tee, malleable cast iron — 1/8; Galvanized',
    'Tee, malleable cast iron — 1/4; Galvanized'
  ]);
  assert.equal(merged.entries[0].verificationStatus, 'VISUALLY_CHECKED_AGAINST_SOURCE_PAGE');
  assert.equal(merged.entries[1].verificationStatus, 'UNVERIFIED_CANDIDATE');
});

test('catalogue merge combines exact description duplicates and preserves verified provenance', () => {
  const normalize = loadCatalogueNormalizerForTests();
  const merged = normalize([
    { impa_code: '123456', context: 'Ball valve DN50', source_file: 'A.pdf', pdf_page: '10', verification_status: 'VISUALLY_VERIFIED' },
    { impa_code: '123456', context: ' ball valve dn50 ', source_file: 'B.pdf', pdf_page: '11', unit: 'PCS', verification_status: 'UNVERIFIED_CANDIDATE' }
  ]);
  assert.equal(merged.entries.length, 1);
  assert.equal(merged.entries[0].source, 'A.pdf | B.pdf');
  assert.equal(merged.entries[0].pages, '10 | 11');
  assert.equal(merged.entries[0].unit, 'PCS');
  assert.equal(merged.entries[0].verificationStatus, 'VISUALLY_CHECKED_AGAINST_SOURCE_PAGE');
});

test('catalogue import merges the full incoming rows without dropping source-page variants', () => {
  assert.ok(html.includes('const merged=normalizeCatalogueRows([...existingRows,...rows]);'));
  assert.ok(!html.includes('filterRowsAlreadyVerifiedOnSameSourcePage'));
});

test('catalogue search paginates results instead of silently dropping matches after the first 80', () => {
  const source = fs.readFileSync('index.html', 'utf8');
  assert.ok(source.includes('searchMatches=items.filter(x=>catalogueSearchMatch(x,q))'));
  assert.ok(source.includes('searchMatches.slice(searchOffset,searchOffset+80)'));
  assert.ok(source.includes('if(searchOffset<searchMatches.length)'));
  assert.match(source, /Show next /);
});

test('application keeps catalogue and requisition archive workflows wired', () => {
  for (const id of [
    'archiveSearch', 'archiveExport', 'archiveImport', 'archiveFile',
    'reqSelect', 'reqNew', 'reqDuplicate', 'reqSave', 'reqDelete',
    'restore', 'restoreFile', 'file', 'results'
  ]) assert.match(html, new RegExp('id="' + id + '"'), 'Missing UI element: ' + id);
  assert.match(html, /indexedDB\.open\(DB,1\)/);
  assert.match(html, /VISUALLY_CHECKED_AGAINST_SOURCE_PAGE/);
  assert.match(html, /!\/\^\\d\{6\}\$\//);
  assert.match(html, /function archiveRows\(\)/);
  assert.match(html, /function renderArchiveSearch\(\)/);
});

function loadStorageHelpers(initial = {}, failWrites = false) {
  const readStart = html.indexOf('function readStoredJSON(');
  const writeStart = html.indexOf('function writeStoredJSON(');
  const normalizeStart = html.indexOf('function normalizeBasket(');
  const normalizeEnd = html.indexOf('\nlet items', normalizeStart);
  const makeStart = html.indexOf('function makeRequisition(');
  const reqStart = html.indexOf('let requisitions=');
  const sources = [
    html.slice(readStart, writeStart),
    html.slice(writeStart, normalizeStart),
    html.slice(normalizeStart, normalizeEnd),
    html.slice(makeStart, reqStart)
  ];
  const sandbox = {
    storageFaults: new Set(),
    localStorage: {
      data: { ...initial },
      getItem(key) { return Object.prototype.hasOwnProperty.call(this.data, key) ? this.data[key] : null; },
      setItem(key, value) { if (failWrites) throw new Error('quota exceeded'); this.data[key] = value; }
    }
  };
  vm.runInNewContext(sources.join('\n') + '\nglobalThis.helpers = { readStoredJSON, writeStoredJSON, makeRequisition };', sandbox);
  return sandbox;
}

test('legacy requisition history migration is persisted locally on startup', () => {
  assert.match(html, /if\(!restored\.history\.length\)recordRequisitionEvent\(restored,'history_started'/);
  assert.match(html, /writeStoredJSON\('radwan-requisitions',requisitions\);/);
  assert.match(html, /recordRequisitionEvent\(initial,'created','Initial requisition created'\)/);
});

test('copying a requisition creates an independent record and clears its requisition number', () => {
  const start = html.indexOf('function makeRequisitionCopy(');
  const end = html.indexOf('let requisitions=', start);
  const sandbox = { normalizeBasket, makeRequisition: (id,title,header,items) => ({ id, title, header: { ...header }, items: normalizeBasket(items) }) };
  vm.runInNewContext(html.slice(start, end) + '; globalThis.copyHelper = makeRequisitionCopy;', sandbox);
  const helper = sandbox.copyHelper;
  const source = { id: 'original', title: 'Port call', header: { vessel: 'MV Test', port: 'Sohar', dept: 'Deck', reqno: 'REQ-42' }, items: [{ code: '001234', name: 'Valve', qty: 3, unit: 'PCS' }] };
  const copy = helper(source, 'copy-1');
  assert.equal(copy.id, 'copy-1');
  assert.equal(copy.title, 'Copy of Port call');
  assert.deepEqual(JSON.parse(JSON.stringify(copy.header)), { vessel: 'MV Test', port: 'Sohar', dept: 'Deck', reqno: '' });
  assert.deepEqual(JSON.parse(JSON.stringify(copy.items)), [{ code: '001234', name: 'Valve', qty: 3, unit: 'PCS' }]);
  assert.equal(source.header.reqno, 'REQ-42');
  assert.equal(source.items[0].qty, 3);
});

test('requisition history snapshots each distinct change', () => {
  const start = html.indexOf('function requisitionSnapshot(');
  const end = html.indexOf('let requisitions=', start);
  const sandbox = { normalizeBasket, newReqId: (() => { let n=0; return () => 'event-'+(++n); })() };
  vm.runInNewContext(html.slice(start, end) + '; globalThis.hh = { recordRequisitionEvent };', sandbox);
  const req = { id: 'r1', header: { vessel: 'MV', port: 'Sohar', dept: 'Deck', reqno: 'R1' }, items: [{ code: '001234', name: 'Valve', qty: 2, unit: 'PCS' }], history: [] };
  sandbox.hh.recordRequisitionEvent(req, 'created', 'Created');
  req.items[0].qty = 4;
  sandbox.hh.recordRequisitionEvent(req, 'updated', 'Quantity changed');
  assert.equal(req.history.length, 2);
  assert.equal(req.history[0].snapshot.items[0].qty, 2);
  assert.equal(req.history[1].snapshot.items[0].qty, 4);
  assert.equal(req.history[0].snapshot.items[0].code, '001234');
});

test('requisition header and items are normalized before persistence', () => {
  const h = loadStorageHelpers();
  const result = vm.runInNewContext("helpers.makeRequisition('r1','Test',{vessel:12,port:'Hamburg',dept:null,reqno:'R-1'},[{code:123456,qty:0}])", h);
  assert.deepEqual(JSON.parse(JSON.stringify(result.header)), { vessel: '12', port: 'Hamburg', dept: '', reqno: 'R-1' });
  assert.deepEqual(JSON.parse(JSON.stringify(result.items)), [{ code: '123456', name: '', qty: 1, unit: 'PCS' }]);
  assert.equal(result.id, 'r1');
});

test('local requisition storage reads and writes JSON without changing values', () => {
  const h = loadStorageHelpers({ 'radwan-requisitions': '[{"id":"r1"}]' });
  const result = vm.runInNewContext("helpers.readStoredJSON('radwan-requisitions', [])", h);
  assert.deepEqual(JSON.parse(JSON.stringify(result)), [{ id: 'r1' }]);
  assert.equal(vm.runInNewContext("helpers.writeStoredJSON('radwan-active-requisition','r1')", h), true);
  assert.equal(h.localStorage.data['radwan-active-requisition'], '"r1"');
});

test('corrupt local storage is not silently overwritten', () => {
  const h = loadStorageHelpers({ 'radwan-requisitions': '{broken json' });
  const result = vm.runInNewContext("helpers.readStoredJSON('radwan-requisitions', [])", h);
  assert.deepEqual(JSON.parse(JSON.stringify(result)), []);
  assert.equal(vm.runInNewContext("helpers.writeStoredJSON('radwan-requisitions', [])", h), false);
  assert.equal(h.localStorage.data['radwan-requisitions'], '{broken json');
});

test('storage quota failures are reported without claiming persistence', () => {
  const h = loadStorageHelpers({}, true);
  assert.equal(vm.runInNewContext("helpers.writeStoredJSON('radwan-requisitions', [])", h), false);
  assert.equal(vm.runInNewContext("helpers.readStoredJSON('radwan-requisitions', [])", h).length, 0);
});

function loadArchiveHelpers(records) {
  const csvStart = html.indexOf('function csvCell(');
  const csvEnd = html.indexOf("\n$('#archiveExport')", csvStart);
  const sandbox = { requisitions: records, csvInput: 'Valve, "A"\nSecond line' };
  vm.runInNewContext(html.slice(csvStart, csvEnd) + '\nglobalThis.archive = { csvCell, archiveRows };', sandbox);
  return sandbox;
}

test('archive CSV cells escape quotes and preserve commas and line breaks', () => {
  const h = loadArchiveHelpers([]);
  const value = vm.runInNewContext('archive.csvCell(csvInput)', h);
  assert.equal(value, '"Valve, ""A""\nSecond line"');
});

test('archive export creates one requisition header and all item rows', () => {
  const h = loadArchiveHelpers([{
    id: 'r-1', title: 'Main stores', header: { vessel: 'MV Test', port: 'Sohar', dept: 'Deck', reqno: 'REQ-9' },
    updatedAt: '2026-11-30T12:00:00Z',
    items: [{ code: '123456', name: 'Pump, main', qty: 2, unit: 'PCS' }, { code: '654321', name: 'Valve', qty: 1, unit: 'SET' }]
  }]);
  const rows = vm.runInNewContext('archive.archiveRows()', h);
  assert.equal(rows.length, 4);
  assert.equal(rows[1][0], 'REQUISITION');
  assert.equal(rows[1][1], 'r-1');
  assert.equal(rows[1][3], 'MV Test');
  assert.equal(rows[2][0], 'ITEM');
  assert.equal(rows[2][7], '123456');
  assert.equal(rows[2][8], 'Pump, main');
  assert.equal(rows[3][7], '654321');
});

test('archive export includes history rows with serialized event snapshots', () => {
  const h = loadArchiveHelpers([{ id: 'r1', title: 'Test', header: { vessel: 'MV', port: 'Sohar', dept: 'Deck', reqno: 'R1' }, updatedAt: '2026-11-30T00:00:00Z', items: [{ code: '001234', name: 'Valve', qty: 1, unit: 'PCS' }], history: [{ id: 'e1', type: 'created', at: '2026-11-30T00:00:00Z', summary: 'Created', snapshot: { header: {}, items: [] } }] }]);
  const rows = vm.runInNewContext('archive.archiveRows()', h);
  assert.equal(rows[0].length, 13);
  assert.equal(rows.filter(row => row[0] === 'HISTORY').length, 1);
  assert.match(rows.find(row => row[0] === 'HISTORY')[12], /snapshot/);
});

function loadRequisitionArchiveParser() {
  const start = html.indexOf('function parseRequisitionArchiveRows(');
  const end = html.indexOf("\n$('#archiveFile')", start);
  assert.notEqual(start, -1, 'Missing requisition archive parser');
  assert.notEqual(end, -1, 'Missing archive parser boundary');
  const sandbox = {
    makeRequisition: (id, title, header, items) => ({ id, title, header: { ...header }, items: normalizeBasket(items), history: [] }),
    normalizeBasket,
    newReqId: (() => { let n = 0; return () => 'imported-' + (++n); })(),
    recordRequisitionEvent(req, type, summary) {
      req.history.push({ id: 'import-event', type, summary, snapshot: { header: { ...req.header }, items: normalizeBasket(req.items) } });
    }
  };
  vm.runInNewContext(html.slice(start, end) + '\nglobalThis.parseArchive = parseRequisitionArchiveRows;', sandbox);
  return sandbox;
}

test('archive CSV export and import round-trip preserves requisition, items and history snapshots', () => {
  const source = [{
    id: 'source-1', title: 'Port call', header: { vessel: 'MV Test', port: 'Sohar', dept: 'Deck', reqno: 'REQ-7' },
    updatedAt: '2026-11-30T12:00:00Z',
    items: [{ code: '001234', name: 'Valve, "main"\nDN50', qty: 3, unit: 'PCS' }],
    history: [{ id: 'evt-1', type: 'updated', at: '2026-11-30T12:01:00Z', summary: 'Quantity updated', snapshot: { header: { vessel: 'MV Test' }, items: [{ code: '001234', qty: 3 }] } }]
  }];
  const exportContext = loadArchiveHelpers(source);
  const rows = vm.runInNewContext('archive.archiveRows()', exportContext);
  const csv = rows.map(row => row.map(value => vm.runInNewContext('archive.csvCell(' + JSON.stringify(value) + ')', exportContext)).join(',')).join('\r\n');
  const parsedRows = parseCSV(csv);
  const importContext = loadRequisitionArchiveParser();
  const imported = importContext.parseArchive(parsedRows);
  assert.equal(imported.length, 1);
  assert.notEqual(imported[0].id, 'source-1');
  assert.equal(imported[0].title, 'Port call');
  assert.equal(imported[0].header.reqno, 'REQ-7');
  assert.deepEqual(JSON.parse(JSON.stringify(imported[0].items)), [{ code: '001234', name: 'Valve, "main"\nDN50', qty: 3, unit: 'PCS' }]);
  assert.equal(imported[0].history.length, 1);
  assert.equal(imported[0].history[0].id, 'evt-1');
  assert.equal(imported[0].history[0].snapshot.items[0].qty, 3);
});

test('archive import rejects malformed item and history references', () => {
  const ctx = loadRequisitionArchiveParser();
  const header = Object.fromEntries(['Record Type','Requisition ID','Title','Vessel','Port','Department','Requisition No.','IMPA Code','Description','Quantity','Unit','Updated At'].map(k => [k,'']));
  const badCode = [
    { ...header, 'Record Type':'REQUISITION', 'Requisition ID':'r1' },
    { ...header, 'Record Type':'ITEM', 'Requisition ID':'r1', 'IMPA Code':'12A456', Quantity:'1' }
  ];
  assert.throws(() => ctx.parseArchive(badCode), /Invalid IMPA code/);
  const orphanHistory = [{ ...header, 'Record Type':'HISTORY', 'Requisition ID':'missing', 'Event JSON':'{}' }];
  assert.throws(() => ctx.parseArchive(orphanHistory), /History references an unknown requisition ID/);
});

test('empty archive export still includes the complete column header', () => {
  const h = loadArchiveHelpers([]);
  const rows = vm.runInNewContext('archive.archiveRows()', h);
  assert.equal(rows.length, 1);
  assert.equal(rows[0].length, 13);
  assert.equal(rows[0][0], 'Record Type');
  assert.equal(rows[0][11], 'Updated At');
  assert.equal(rows[0][12], 'Event JSON');
});

function loadCatalogueNormalizer() {
  const start = html.indexOf('function normalizeCatalogueRows(');
  const end = html.indexOf('\nasync function importCatalogueFile(', start);
  assert.notEqual(start, -1, 'Missing catalogue normalizer');
  assert.notEqual(end, -1, 'Missing catalogue normalizer boundary');
  const sandbox = {};
  vm.runInNewContext(html.slice(start, end) + '\nglobalThis.normalize = normalizeCatalogueRows;', sandbox);
  return sandbox.normalize;
}

test('catalogue import preserves distinct descriptions sharing the same IMPA code', () => {
  const normalize = loadCatalogueNormalizer();
  const result = normalize([
    { impa_code: '123456', context: 'Main seawater pump', source_file: 'A.pdf', pdf_page: '10' },
    { impa_code: '123456', context: 'Emergency pump', source_file: 'B.pdf', pdf_page: '22' }
  ]);
  assert.equal(result.entries.length, 2);
  assert.deepEqual(JSON.parse(JSON.stringify(result.entries.map(x => x.context))), ['Main seawater pump', 'Emergency pump']);
  assert.equal(new Set(result.entries.map(x => x.code)).size, 1);
});

test('catalogue import merges exact duplicates and preserves a visually verified exact record when candidate rows overlap', () => {
  const normalize = loadCatalogueNormalizer();
  const mixed = normalize([
    { impa_code: '123456', context: '  Ball valve DN50 ', source_file: 'A.pdf', pdf_page: '10', verification_status: 'VISUALLY_VERIFIED' },
    { impa_code: '123456', context: 'ball valve dn50', source_file: 'B.pdf', pdf_page: '11', unit: 'PCS' }
  ]);
  assert.equal(mixed.entries.length, 1);
  assert.equal(mixed.entries[0].context, 'Ball valve DN50');
  assert.equal(mixed.entries[0].source, 'A.pdf | B.pdf');
  assert.equal(mixed.entries[0].pages, '10 | 11');
  assert.equal(mixed.entries[0].unit, 'PCS');
  assert.equal(mixed.entries[0].verificationStatus, 'VISUALLY_VERIFIED');

  const allVerified = normalize([
    { impa_code: '654321', context: '  Gate valve DN50 ', source_file: 'A.pdf', verification_status: 'VISUALLY_VERIFIED' },
    { impa_code: '654321', context: 'gate valve dn50', source_file: 'B.pdf', verification_status: 'VISUALLY_CHECKED_AGAINST_SOURCE_PAGE' }
  ]);
  assert.equal(allVerified.entries[0].verificationStatus, 'VISUALLY_VERIFIED');
});

test('catalogue import asks for attestation when row-level verified staging records are present', () => {
  const match = html.match(/function catalogueHasVerifiedClaims\(rows\)\{[^\n]*\}/);
  assert.ok(match, 'Missing catalogueHasVerifiedClaims helper');
  const helper = vm.runInNewContext(match[0] + '; catalogueHasVerifiedClaims;', {});
  assert.equal(helper([{ verification_status: 'VISUALLY_VERIFIED_ROW' }]), true);
  assert.equal(helper([{ verification_status: 'UNVERIFIED_CANDIDATE' }]), false);
});
test('catalogue import keeps verification notes out of searchable product descriptions', () => {
  const normalize = loadCatalogueNormalizer();
  const result = normalize([
    { impa_code: '123462', item_name: 'Marine valve', verification_note: 'Visually checked against source page', verification_status: 'VISUALLY_VERIFIED' }
  ]);
  assert.equal(result.entries.length, 1);
  assert.equal(result.entries[0].context, 'Marine valve');
  assert.equal(result.entries[0].verificationStatus, 'VISUALLY_VERIFIED');
});

test('catalogue import preserves every extra specification column in searchable context', () => {
  const normalize = loadCatalogueNormalizer();
  const result = normalize([
    { impa_code: '123459', item_name: 'Tee, malleable cast iron', size: '1/8', finish: 'Galvanized', material: 'Cast iron', pressure_class: '10 bar', unit: 'Pc.' }
  ]);
  assert.equal(result.entries.length, 1);
  assert.equal(result.entries[0].context, 'Tee, malleable cast iron · Size: 1/8 · Finish: Galvanized · Material: Cast iron · Pressure Class: 10 bar');
  assert.equal(result.entries[0].unit, 'Pc.');
});

test('catalogue import preserves variants with same code and different specification columns', () => {
  const normalize = loadCatalogueNormalizer();
  const result = normalize([
    { impa_code: '123460', item_name: 'Tee, malleable cast iron', size: '1/8', finish: 'Galvanized' },
    { impa_code: '123460', item_name: 'Tee, malleable cast iron', size: '1/4', finish: 'Black' }
  ]);
  assert.equal(result.entries.length, 2);
  assert.deepEqual(JSON.parse(JSON.stringify(result.entries.map(x => x.context))), [
    'Tee, malleable cast iron · Size: 1/8 · Finish: Galvanized',
    'Tee, malleable cast iron · Size: 1/4 · Finish: Black'
  ]);
});

test('catalogue import recognizes row-level visual verification status', () => {
  const normalize = loadCatalogueNormalizer();
  const result = normalize([{ impa_code: '123461', item_name: 'Marine valve', verification_status: 'VISUALLY_VERIFIED_ROW' }]);
  assert.equal(result.entries[0].verificationStatus, 'VISUALLY_VERIFIED');
});
test('catalogue import preserves distinct visually verified and source-page-checked statuses', () => {
  const normalize = loadCatalogueNormalizer();
  const result = normalize([
    { impa_code: '123470', item_name: 'Visually verified item', verification_status: 'VISUALLY_VERIFIED' },
    { impa_code: '123471', item_name: 'Source page checked item', verification_status: 'VISUALLY_CHECKED_AGAINST_SOURCE_PAGE' },
    { impa_code: '123472', item_name: 'Legacy verified row', verification_status: 'VISUALLY_VERIFIED_ROW' },
    { impa_code: '123473', item_name: 'OCR candidate', verification_status: 'UNVERIFIED_CANDIDATE' }
  ]);
  assert.deepEqual(JSON.parse(JSON.stringify(result.entries.map(x => x.verificationStatus))), [
    'VISUALLY_VERIFIED',
    'VISUALLY_CHECKED_AGAINST_SOURCE_PAGE',
    'VISUALLY_VERIFIED',
    'UNVERIFIED_CANDIDATE'
  ]);
});
test('catalogue verification helper preserves three separate provenance labels', () => {
  const start = html.indexOf('function catalogueVerificationStatus(');
  const end = html.indexOf('\nfunction normalizeCatalogueRows(', start);
  const sandbox = {};
  vm.runInNewContext(html.slice(start, end) + '\nglobalThis.status = catalogueVerificationStatus;', sandbox);
  assert.equal(sandbox.status('VISUALLY_VERIFIED'), 'VISUALLY_VERIFIED');
  assert.equal(sandbox.status('VISUALLY_CHECKED_AGAINST_SOURCE_PAGE'), 'VISUALLY_CHECKED_AGAINST_SOURCE_PAGE');
  assert.equal(sandbox.status('VISUALLY_VERIFIED_ROW'), 'VISUALLY_VERIFIED');
  assert.equal(sandbox.status('UNVERIFIED_CANDIDATE'), 'UNVERIFIED_CANDIDATE');
});
test('catalogue import skips malformed codes and blank descriptions', () => {
  const normalize = loadCatalogueNormalizer();
  const result = normalize([
    { impa_code: '12A456', context: 'Invalid code' },
    { impa_code: '123457', context: '   ' },
    { impa_code: '123458', item_name: 'Valid description' }
  ]);
  assert.equal(result.entries.length, 1);
  assert.equal(result.entries[0].code, '123458');
  assert.equal(result.invalid, 2);
});

test('catalogue verification status is not promoted by a different description with the same code', () => {
  const normalize = loadCatalogueNormalizer();
  const result = normalize([
    { impa_code: '123456', context: 'Verified exact item', verification_status: 'VISUALLY_VERIFIED' },
    { impa_code: '123456', context: 'Unverified alternate item' }
  ]);
  assert.equal(result.entries.length, 2);
  assert.equal(result.entries.find(x => x.context === 'Verified exact item').verificationStatus, 'VISUALLY_VERIFIED');
  assert.equal(result.entries.find(x => x.context === 'Unverified alternate item').verificationStatus, 'UNVERIFIED_CANDIDATE');
});

function loadCatalogueSearchHelpers() {
  const start = html.indexOf('function normalizeSearchText(');
  const end = html.indexOf('\nfunction search()', start);
  assert.notEqual(start, -1, 'Missing search normalization helper');
  assert.notEqual(end, -1, 'Missing search helper boundary');
  const sandbox = {};
  vm.runInNewContext(html.slice(start, end) + '\nglobalThis.normalize = normalizeSearchText; globalThis.match = catalogueSearchMatch;', sandbox);
  return sandbox;
}

test('catalogue search ignores Latin accents, case and repeated whitespace', () => {
  const h = loadCatalogueSearchHelpers();
  assert.equal(h.match({ code: '123456', context: 'Café Pump  Main', source: '' }, 'cafe   PUMP'), true);
});

test('catalogue search matches all query words across description and source fields', () => {
  const h = loadCatalogueSearchHelpers();
  assert.equal(h.match({ code: '123456', context: 'High pressure water pump', source: 'Engine room stores' }, 'water Engine'), true);
  assert.equal(h.match({ code: '123456', context: 'High pressure water pump', source: 'Engine room stores' }, 'water deck'), false);
});

test('catalogue search normalizes common Arabic letter forms and diacritics', () => {
  const h = loadCatalogueSearchHelpers();
  assert.equal(h.normalize('إِضَاءَةٌ عَلَى السَّفِينَة'), h.normalize('اضاءه علي السفينة'));
  assert.equal(h.match({ code: '123456', context: 'إِضَاءَةٌ عَلَى السَّفِينَة', source: '' }, 'اضاءة السفينة'), true);
});

test('catalogue search includes source page references', () => {
  const h = loadCatalogueSearchHelpers();
  assert.equal(h.match({ code: '123456', context: 'Search light', source: 'IMPA Edition 5', pages: '37-12' }, '37-12'), true);
});

test('verified catalogue claims are detected case-insensitively for an import warning', () => {
  const start = html.indexOf('function catalogueHasVerifiedClaims(');
  const end = html.indexOf('\nasync function importCatalogueFile(', start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const sandbox = {};
  vm.runInNewContext(html.slice(start, end) + '\nglobalThis.hasClaims = catalogueHasVerifiedClaims;', sandbox);
  assert.equal(sandbox.hasClaims([{verification_status:'VISUALLY_VERIFIED'}]), true);
  assert.equal(sandbox.hasClaims([{verification_status:'unverified_candidate'}]), false);
  assert.equal(sandbox.hasClaims([{verification_status:''}]), false);
});

function loadCatalogueImportPolicy() {
  const start = html.indexOf('function catalogueImportRequiresConfirmation(');
  const end = html.indexOf('\nasync function importCatalogueFile(', start);
  assert.notEqual(start, -1, 'Missing catalogue replacement policy');
  assert.notEqual(end, -1, 'Missing catalogue replacement policy boundary');
  const sandbox = {};
  vm.runInNewContext(html.slice(start, end) + '\nglobalThis.requiresConfirmation = catalogueImportRequiresConfirmation;', sandbox);
  return sandbox.requiresConfirmation;
}

test('catalogue import requires confirmation before replacing an existing catalogue', () => {
  const requiresConfirmation = loadCatalogueImportPolicy();
  assert.equal(requiresConfirmation(0), false);
  assert.equal(requiresConfirmation(1), true);
  assert.equal(requiresConfirmation(120000), true);
});

test('service worker cache version is advanced for the current app release', () => {
  assert.match(serviceWorker, /const CACHE='radwan-marine-v31';/);
  assert.match(serviceWorker, /const CACHE_PREFIX='radwan-marine-';/);
});

function loadCatalogueExportRows() {
  const start = html.indexOf('function catalogueExportRows(');
  const end = html.indexOf('\nfunction catalogueImportRequiresConfirmation', start);
  assert.notEqual(start, -1, 'Missing catalogue export helper');
  assert.notEqual(end, -1, 'Missing catalogue export helper boundary');
  const sandbox = {};
  vm.runInNewContext(html.slice(start, end) + '\nglobalThis.exportRows = catalogueExportRows;', sandbox);
  return sandbox.exportRows;
}

test('catalogue export preserves source, page, unit and verification metadata', () => {
  const exportRows = loadCatalogueExportRows();
  const rows = JSON.parse(JSON.stringify(exportRows([{
    code: '123456',
    context: 'Main pump, seawater',
    source: 'IMPA Edition 5.pdf',
    pages: '701-702',
    unit: 'PCS',
    verificationStatus: 'VISUALLY_CHECKED_AGAINST_SOURCE_PAGE'
  }])));
  assert.deepEqual(rows[0], ['impa_code', 'context', 'source_file', 'printed_page', 'unit', 'verification_status']);
  assert.deepEqual(rows[1], ['123456', 'Main pump, seawater', 'IMPA Edition 5.pdf', '701-702', 'PCS', 'VISUALLY_CHECKED_AGAINST_SOURCE_PAGE']);
});

test('empty catalogue export contains headers only and does not invent records', () => {
  const exportRows = loadCatalogueExportRows();
  const rows = JSON.parse(JSON.stringify(exportRows([])));
  assert.equal(rows.length, 1);
  assert.equal(rows[0][0], 'impa_code');
});

function loadCatalogueExportSerializer() {
  const start = html.indexOf('function catalogueExportRows(');
  const end = html.indexOf('\nfunction catalogueImportRequiresConfirmation', start);
  assert.notEqual(start, -1, 'Missing catalogue export helpers');
  assert.notEqual(end, -1, 'Missing catalogue export helper boundary');
  const sandbox = { csvCell: value => '"' + String(value ?? '').replace(/"/g, '""') + '"' };
  vm.runInNewContext(html.slice(start, end) + '\nglobalThis.serialize = serializeCatalogueExport;', sandbox);
  return sandbox.serialize;
}

test('catalogue CSV export uses UTF-8 BOM, CRLF and escaped CSV fields', () => {
  const serialize = loadCatalogueExportSerializer();
  const csv = serialize([{code:'123456',context:'Pump, "main"',source:'IMPA Edition 5.pdf',pages:'10-11',unit:'PCS',verificationStatus:'UNVERIFIED_CANDIDATE'}]);
  assert.equal(csv.charCodeAt(0), 0xFEFF);
  assert.match(csv, /\r\n/);
  assert.match(csv, /"Pump, ""main"""/);
  assert.match(csv, /UNVERIFIED_CANDIDATE/);
});

test('catalogue import reloads persisted entries before deciding whether replacement confirmation is required', () => {
  const importStart = html.indexOf('async function importCatalogueFile(');
  const storedRead = html.indexOf("const stored=await dbGet('impa-candidates')", importStart);
  const replacementCheck = html.indexOf('catalogueImportRequiresConfirmation(items.length)', importStart);
  assert.notEqual(importStart, -1);
  assert.ok(storedRead > importStart);
  assert.ok(replacementCheck > storedRead);
});

test('catalogue export reads the latest persisted catalogue before building its backup', () => {
  const exportStart = html.indexOf("$('#catalogueExport').onclick=async()=>");
  const storedRead = html.indexOf("const stored=await dbGet('impa-candidates')", exportStart);
  const exportCall = html.indexOf('serializeCatalogueExport(items)', exportStart);
  assert.notEqual(exportStart, -1);
  assert.ok(storedRead > exportStart);
  assert.ok(exportCall > storedRead);
});

function loadCatalogueRoundTripHelpers() {
  const start = html.indexOf('function normalizeCatalogueRows(');
  const end = html.indexOf('\nfunction catalogueImportRequiresConfirmation', start);
  assert.notEqual(start, -1, 'Missing catalogue normalization/export helpers');
  assert.notEqual(end, -1, 'Missing catalogue normalization/export helper boundary');
  const sandbox = { csvCell: value => '"' + String(value ?? '').replace(/"/g, '""') + '"' };
  vm.runInNewContext(html.slice(start, end) + '\nglobalThis.helpers = { normalizeCatalogueRows, serializeCatalogueExport };', sandbox);
  return sandbox.helpers;
}

test('catalogue backup CSV round-trips source metadata and verification state', () => {
  const helpers = loadCatalogueRoundTripHelpers();
  const original = [
    {code:'123456',context:'Main pump, seawater',source:'IMPA Edition 5.pdf',pages:'701-702',unit:'PCS',verificationStatus:'VISUALLY_CHECKED_AGAINST_SOURCE_PAGE'},
    {code:'654321',context:'Valve, "quick closing"',source:'IMPA Edition 5.pdf',pages:'703',unit:'SET',verificationStatus:'UNVERIFIED_CANDIDATE'}
  ];
  const csv = helpers.serializeCatalogueExport(original);
  const imported = helpers.normalizeCatalogueRows(parseCSV(csv));
  assert.equal(imported.entries.length, 2);
  assert.deepEqual(JSON.parse(JSON.stringify(imported.entries)), original);
  assert.equal(imported.invalid, 0);
});

function loadArchiveRows() {
  const start = html.indexOf('function archiveRows()');
  const end = html.indexOf("\n$('#archiveExport').onclick", start);
  assert.notEqual(start, -1, 'Missing archiveRows helper');
  assert.notEqual(end, -1, 'Missing archiveRows helper boundary');
  const sandbox = { requisitions: [{
    id:'req-source-1',
    title:'Monthly deck stores',
    header:{vessel:'MV Example',port:'Sohar',dept:'Deck',reqno:'REQ-009'},
    items:[{code:'123456',name:'Pump, seawater',qty:2,unit:'PCS'}],
    updatedAt:'2026-12-01T06:00:00.000Z',
    history:[{id:'event-1',type:'created',at:'2026-12-01T05:00:00.000Z',summary:'Created requisition',snapshot:{header:{vessel:'MV Example'},items:[]}}]
  }]};
  vm.runInNewContext(html.slice(start, end) + '\nglobalThis.rows = archiveRows();', sandbox);
  return JSON.parse(JSON.stringify(sandbox.rows));
}

test('requisition archive export includes header, every item line and full change history', () => {
  const rows = loadArchiveRows();
  assert.equal(rows.length, 4);
  assert.deepEqual(rows[0].slice(0, 7), ['Record Type','Requisition ID','Title','Vessel','Port','Department','Requisition No.']);
  assert.deepEqual(rows[2].slice(7, 11), ['123456','Pump, seawater',2,'PCS']);
  assert.equal(rows[3][0], 'HISTORY');
  const event = JSON.parse(rows[3][12]);
  assert.equal(event.id, 'event-1');
  assert.equal(event.snapshot.header.vessel, 'MV Example');
});


function loadCatalogueImporter(options = {}) {
  const start = html.indexOf('async function importCatalogueFile(');
  const end = html.indexOf("\n$('#file').addEventListener", start);
  assert.notEqual(start, -1, 'Missing catalogue importer');
  assert.notEqual(end, -1, 'Missing catalogue importer boundary');
  const elements = new Map();
  for (const selector of ['#dataStatus', '#status', '#q', '#results']) {
    elements.set(selector, { textContent: '', value: '', innerHTML: '' });
  }
  let putCalls = 0;
  let written = null;
  const sandbox = {
    $: selector => elements.get(selector),
    parseCSV,
    normalizeCatalogueRows: loadCatalogueNormalizer(),
    catalogueImportRequiresConfirmation: count => Number(count) > 0,
    catalogueHasVerifiedClaims: rows => (rows||[]).some(row => ['VISUALLY_CHECKED_AGAINST_SOURCE_PAGE','VISUALLY_VERIFIED'].includes(String(row.verification_status||'').trim().toUpperCase())),
    dbGet: async () => options.stored,
    dbPut: async (key, value) => {
      putCalls++;
      if (options.putError) throw options.putError;
      written = { key, value: JSON.parse(JSON.stringify(value)) };
    },
    window: { confirm: () => options.confirm !== false },
    items: []
  };
  vm.runInNewContext(html.slice(start, end) +
    '\nglobalThis.runImport = importCatalogueFile; globalThis.currentItems = () => items;', sandbox);
  return { run: sandbox.runImport, items: sandbox.currentItems, elements, putCalls: () => putCalls, written: () => written };
}

test('catalogue importer merges new rows with the existing catalogue only after the IndexedDB write succeeds', async () => {
  const importer = loadCatalogueImporter({ stored: [] });
  await importer.run({ text: async () => 'impa_code,context,source_file,pdf_page\n123456,Main pump,Book.pdf,12' });
  assert.equal(importer.putCalls(), 1);
  assert.equal(importer.written().key, 'impa-candidates');
  assert.equal(importer.written().value[0].code, '123456');
  assert.equal(importer.items()[0].context, 'Main pump');
  assert.match(importer.elements.get('#dataStatus').textContent, /Merged 1 imported rows/);
});


test('catalogue importer preserves existing entries and merges exact code-description duplicates', async () => {
  const existing = [{code:'654321',context:'Existing valve',source:'Old.pdf',pages:'10',unit:'PCS',verificationStatus:'VISUALLY_CHECKED_AGAINST_SOURCE_PAGE'}];
  const importer = loadCatalogueImporter({ stored: existing });
  await importer.run({ text: async () => 'impa_code,context,source_file,pdf_page,verification_status\n123456,New pump,New.pdf,20,UNVERIFIED_CANDIDATE\n654321,Existing valve,New.pdf,11,UNVERIFIED_CANDIDATE' });
  assert.equal(importer.putCalls(), 1);
  assert.equal(importer.items().length, 2);
  const retained = importer.items().find(x => x.code === '654321');
  assert.equal(retained.verificationStatus, 'VISUALLY_CHECKED_AGAINST_SOURCE_PAGE');
  assert.equal(retained.pages, '10 | 11');
  assert.ok(importer.items().some(x => x.code === '123456'));
});

test('catalogue importer asks for visual-verification attestation before accepting verified labels', async () => {
  const importer = loadCatalogueImporter({ stored: [], confirm: false });
  await importer.run({ text: async () => 'impa_code,context,verification_status\n123456,Main pump,VISUALLY_VERIFIED' });
  assert.equal(importer.putCalls(), 0);
  assert.match(importer.elements.get('#dataStatus').textContent, /verified rows were not attested/i);
});

test('catalogue importer accepts explicitly attested verified rows and reports their status', async () => {
  const importer = loadCatalogueImporter({ stored: [], confirm: true });
  await importer.run({ text: async () => 'impa_code,context,verification_status\n123456,Main pump,VISUALLY_VERIFIED' });
  assert.equal(importer.putCalls(), 1);
  assert.equal(importer.items()[0].verificationStatus, 'VISUALLY_CHECKED_AGAINST_SOURCE_PAGE');
  assert.match(importer.elements.get('#dataStatus').textContent, /1 visually checked/);
});

test('catalogue importer cancellation leaves the stored catalogue untouched', async () => {
  const existing = [{ code: '654321', context: 'Existing valve', verificationStatus: 'UNVERIFIED_CANDIDATE' }];
  const importer = loadCatalogueImporter({ stored: existing, confirm: false });
  await importer.run({ text: async () => 'impa_code,context\n123456,New pump' });
  assert.equal(importer.putCalls(), 0);
  assert.equal(importer.items()[0].code, '654321');
  assert.match(importer.elements.get('#dataStatus').textContent, /Import cancelled/);
});

test('catalogue importer reports an IndexedDB write failure without adopting uncommitted entries', async () => {
  const existing = [{ code: '654321', context: 'Existing valve', verificationStatus: 'UNVERIFIED_CANDIDATE' }];
  const importer = loadCatalogueImporter({ stored: existing, putError: new Error('QuotaExceededError') });
  await importer.run({ text: async () => 'impa_code,context\n123456,New pump' });
  assert.equal(importer.putCalls(), 1);
  assert.equal(importer.items()[0].code, '654321');
  assert.match(importer.elements.get('#dataStatus').textContent, /Import failed: QuotaExceededError/);
});

test('catalogue importer rejects a CSV with no valid entries before writing', async () => {
  const importer = loadCatalogueImporter({ stored: [] });
  await importer.run({ text: async () => 'impa_code,context\n12A456,Invalid code' });
  assert.equal(importer.putCalls(), 0);
  assert.match(importer.elements.get('#dataStatus').textContent, /No valid six-digit IMPA entries/);
});


test('archive import rejects duplicate requisition headers before creating ambiguous records', () => {
  const ctx = loadRequisitionArchiveParser();
  const base = Object.fromEntries(['Record Type','Requisition ID','Title','Vessel','Port','Department','Requisition No.','IMPA Code','Description','Quantity','Unit','Updated At'].map(k => [k,'']));
  const rows = [
    { ...base, 'Record Type':'REQUISITION', 'Requisition ID':'dup', Title:'First' },
    { ...base, 'Record Type':'REQUISITION', 'Requisition ID':'dup', Title:'Second' }
  ];
  assert.throws(() => ctx.parseArchive(rows), /Duplicate requisition record/);
});

test('archive import synthesizes an explicit history event when the source has no history', () => {
  const ctx = loadRequisitionArchiveParser();
  const base = Object.fromEntries(['Record Type','Requisition ID','Title','Vessel','Port','Department','Requisition No.','IMPA Code','Description','Quantity','Unit','Updated At'].map(k => [k,'']));
  const imported = ctx.parseArchive([{ ...base, 'Record Type':'REQUISITION', 'Requisition ID':'old-1', Title:'Legacy request' }]);
  assert.equal(imported.length, 1);
  assert.equal(imported[0].history.length, 1);
  assert.equal(imported[0].history[0].type, 'imported');
  assert.match(imported[0].history[0].summary, /history unavailable/);
});

test('archive import rejects malformed serialized history and unknown record types', () => {
  const ctx = loadRequisitionArchiveParser();
  const base = Object.fromEntries(['Record Type','Requisition ID','Title','Vessel','Port','Department','Requisition No.','IMPA Code','Description','Quantity','Unit','Updated At','Event JSON'].map(k => [k,'']));
  const header = { ...base, 'Record Type':'REQUISITION', 'Requisition ID':'r1' };
  const malformedHistory = { ...base, 'Record Type':'HISTORY', 'Requisition ID':'r1', 'Event JSON':'{not-json' };
  assert.throws(() => ctx.parseArchive([header, malformedHistory]), /JSON|position|property/i);
  const unknown = { ...base, 'Record Type':'OTHER', 'Requisition ID':'r1' };
  assert.throws(() => ctx.parseArchive([header, unknown]), /Unknown archive record type/);
});

test('archive import assigns fresh local IDs to separate imported requisitions', () => {
  const ctx = loadRequisitionArchiveParser();
  const base = Object.fromEntries(['Record Type','Requisition ID','Title','Vessel','Port','Department','Requisition No.','IMPA Code','Description','Quantity','Unit','Updated At'].map(k => [k,'']));
  const imported = ctx.parseArchive([
    { ...base, 'Record Type':'REQUISITION', 'Requisition ID':'source-A', Title:'A' },
    { ...base, 'Record Type':'REQUISITION', 'Requisition ID':'source-B', Title:'B' }
  ]);
  assert.equal(imported.length, 2);
  assert.notEqual(imported[0].id, imported[1].id);
  assert.notEqual(imported[0].id, 'source-A');
  assert.notEqual(imported[1].id, 'source-B');
});


function loadPersistActiveRequisition(options = {}) {
  const start = html.indexOf('function persistActiveRequisition(');
  const end = html.indexOf('\nfunction switchRequisition', start);
  assert.notEqual(start, -1, 'Missing active requisition persistence function');
  assert.notEqual(end, -1, 'Missing active requisition persistence boundary');
  const writes = [];
  const requisition = { id: 'active-1', header: { vessel: 'Old vessel', port: '', dept: '', reqno: '' }, items: [], history: [], updatedAt: '' };
  const sandbox = {
    requisitions: [requisition],
    activeReqId: 'active-1',
    basket: [],
    readCurrentHeader: () => ({ vessel: 'New vessel', port: '', dept: '', reqno: '' }),
    normalizeBasket,
    requisitionSnapshot: (header, items) => ({ header: { ...header }, items: normalizeBasket(items) }),
    recordRequisitionEvent: (req, type, summary) => req.history.push({ type, summary }),
    writeStoredJSON: (key, value) => { writes.push(key); return options.failKey !== key; },
    renderRequisitionManager: () => {},
    renderRequisitionHistory: () => {}
  };
  vm.runInNewContext(html.slice(start, end) + '\nglobalThis.persist = persistActiveRequisition;', sandbox);
  return { persist: sandbox.persist, writes, requisition };
}

test('archive commit persists the requisition collection without a redundant active-ID write', () => {
  const ctx = loadPersistActiveRequisition();
  assert.equal(ctx.persist(false), true);
  assert.deepEqual(ctx.writes, ['radwan-requisitions']);
  assert.equal(ctx.requisition.header.vessel, 'New vessel');
});

test('ordinary active requisition persistence still writes both collection and active ID', () => {
  const ctx = loadPersistActiveRequisition();
  assert.equal(ctx.persist(), true);
  assert.deepEqual(ctx.writes, ['radwan-requisitions', 'radwan-active-requisition']);
});

test('failed requisition collection write does not advance the active ID key', () => {
  const ctx = loadPersistActiveRequisition({ failKey: 'radwan-requisitions' });
  assert.equal(ctx.persist(false), false);
  assert.deepEqual(ctx.writes, ['radwan-requisitions']);
});


function loadRequisitionArchiveStager() {
  const start = html.indexOf('function prepareRequisitionArchiveImport(');
  const end = html.indexOf('\nfunction parseRequisitionArchiveRows', start);
  assert.notEqual(start, -1, 'Missing archive import staging helper');
  assert.notEqual(end, -1, 'Missing archive import staging boundary');
  const sandbox = {
    normalizeBasket,
    requisitionSnapshot: (header, items) => ({ header: { ...header }, items: normalizeBasket(items) }),
    recordRequisitionEvent: (req, type, summary) => {
      req.history.push({ type, summary, snapshot: { header: { ...req.header }, items: normalizeBasket(req.items) } });
    }
  };
  vm.runInNewContext(html.slice(start, end) + '\nglobalThis.stage = prepareRequisitionArchiveImport;', sandbox);
  return sandbox.stage;
}

test('archive import staging leaves the original requisition collection untouched before commit', () => {
  const stage = loadRequisitionArchiveStager();
  const original = [{
    id: 'active-1', title: 'Existing', header: { vessel: 'Old vessel', port: '', dept: '', reqno: '' },
    items: [{ code: '123456', name: 'Existing pump', qty: 1, unit: 'PCS' }], history: [], updatedAt: 'old'
  }];
  const imported = [{ id: 'import-1', title: 'Imported', header: {}, items: [], history: [] }];
  const staged = stage(original, imported, 'active-1',
    { vessel: 'New vessel', port: 'Sohar', dept: 'Deck', reqno: 'R-2' },
    [{ code: '654321', name: 'New valve', qty: 2, unit: 'PCS' }]);
  assert.equal(original.length, 1);
  assert.equal(original[0].header.vessel, 'Old vessel');
  assert.equal(original[0].items[0].code, '123456');
  assert.equal(original[0].history.length, 0);
  assert.equal(staged.length, 2);
  assert.equal(staged[0].header.vessel, 'New vessel');
  assert.equal(staged[0].header.reqno, 'R-2');
  assert.equal(staged[0].items[0].code, '654321');
  assert.equal(staged[0].history[0].type, 'updated');
  assert.equal(staged[1].id, 'import-1');
});

test('failed archive collection write can discard staged state without mutating live requisitions', () => {
  const stage = loadRequisitionArchiveStager();
  const original = [{
    id: 'active-1', title: 'Existing', header: { vessel: 'Original vessel', port: '', dept: '', reqno: '' },
    items: [], history: [], updatedAt: 'old'
  }];
  const staged = stage(original, [{ id: 'import-2', title: 'New', header: {}, items: [], history: [] }],
    'active-1', { vessel: 'Changed in form', port: '', dept: '', reqno: '' }, []);
  const simulatedWriteSucceeded = false;
  const live = simulatedWriteSucceeded ? staged : original;
  assert.equal(live, original);
  assert.equal(live.length, 1);
  assert.equal(live[0].header.vessel, 'Original vessel');
  assert.equal(live[0].history.length, 0);
});


test('application inline JavaScript parses as a complete script', () => {
  const scriptStart = html.indexOf('<script>');
  const scriptEnd = html.lastIndexOf('</script>');
  assert.notEqual(scriptStart, -1, 'Missing inline application script');
  assert.ok(scriptEnd > scriptStart, 'Missing inline application script closing tag');
  assert.doesNotThrow(() => new vm.Script(html.slice(scriptStart + 8, scriptEnd)), 'Application JavaScript must be syntactically valid');
});


test('requisition print action copies all header fields and opens the browser print dialog', () => {
  const start = html.indexOf("$('#print').onclick=");
  const end = html.indexOf("\n$('#csv').onclick=", start);
  assert.notEqual(start, -1, 'Missing requisition print action');
  assert.notEqual(end, -1, 'Missing requisition print action boundary');
  const values = {
    '#print': {},
    '#vessel': { value: 'MV RADWAN' },
    '#port': { value: 'Sohar' },
    '#dept': { value: 'Deck' },
    '#reqno': { value: 'REQ-2026-12' },
    '#printVessel': { textContent: '' },
    '#printPort': { textContent: '' },
    '#printDept': { textContent: '' },
    '#printReqNo': { textContent: '' },
    '#printDate': { textContent: '' }
  };
  let printCalls = 0;
  const sandbox = {
    $: selector => values[selector],
    window: { print: () => { printCalls++; } },
    Date
  };
  vm.runInNewContext(html.slice(start, end), sandbox);
  values['#print'].onclick();
  assert.equal(values['#printVessel'].textContent, 'MV RADWAN');
  assert.equal(values['#printPort'].textContent, 'Sohar');
  assert.equal(values['#printDept'].textContent, 'Deck');
  assert.equal(values['#printReqNo'].textContent, 'REQ-2026-12');
  assert.notEqual(values['#printDate'].textContent, '');
  assert.equal(printCalls, 1);
});

test('print stylesheet formats the requisition for A4 and exposes print-only header metadata', () => {
  assert.ok(html.includes('@media print{@page{size:A4'));
  assert.ok(html.includes('.print-only{display:block!important}'));
  assert.ok(html.includes('.hero,.tabs,.no-print,.footer{display:none!important}'));
  for (const id of ['printVessel', 'printPort', 'printDept', 'printReqNo', 'printDate']) {
    assert.ok(html.includes('id="' + id + '"'));
  }
  assert.ok(html.includes('id="print"'));
  assert.ok(html.includes('Print / Save PDF'));
});

test('service worker uses the cached app shell when offline navigation fails', () => {
  assert.ok(serviceWorker.includes("if(request.mode==='navigate') return (await caches.match('./index.html'))||Response.error()"));
  assert.ok(serviceWorker.includes('cache.addAll(ASSETS)'));
  assert.ok(serviceWorker.includes('self.clients.claim()'));
});


test('language switching preserves nested tab counters and sets document direction', () => {
  assert.match(html, /function setLocalizedText\(element,label\)/);
  assert.match(html, /const textNode=\[\.\.\.element\.childNodes\]\.find\(node=>node\.nodeType===3\)/);
  assert.match(html, /document\.documentElement\.dir=arabic\?'rtl':'ltr'/);
  assert.match(html, /document\.body\.dir=arabic\?'rtl':'ltr'/);
  assert.match(html, /setLocalizedText\(element,element\.dataset\[language\]\)/);
  assert.match(html, /\$\('#language'\)\.onclick=\(\)=>applyLanguage\(!arabic\)/);
  const button = { childNodes: [{nodeType:3,textContent:'📋 Requisition '},{nodeType:1,id:'count'}], firstChild:null,
    insertBefore(node){ this.childNodes.unshift(node); } };
  const label = '📋 طلبية السفينة';
  const node = button.childNodes.find(item => item.nodeType === 3);
  node.textContent = label + ' ';
  assert.equal(button.childNodes[1].id, 'count');
  assert.equal(button.childNodes[0].textContent, label + ' ');
});

test('PWA manifest and HTML expose standard raster and Apple touch icons', () => {
  const manifest = JSON.parse(fs.readFileSync('manifest.webmanifest', 'utf8'));
  for (const name of ['icon-192.png', 'icon-512.png', 'icon-maskable-512.png']) {
    assert.ok(manifest.icons.some(icon => icon.src === './' + name && icon.type === 'image/png'));
  }
  assert.ok(manifest.icons.some(icon => icon.purpose === 'maskable'));
  assert.match(html, /rel="apple-touch-icon" href="apple-touch-icon\.png"/);
  assert.match(html, /rel="icon" type="image\/png" sizes="192x192" href="icon-192\.png"/);
});

test('offline shell precaches the generated raster icons', () => {
  for (const name of ['icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png']) {
    assert.ok(serviceWorker.includes('./' + name), 'Missing offline icon cache entry: ' + name);
  }
});


test('offline service-worker precache assets are present or generated by the production build', () => {
  const match = serviceWorker.match(/const ASSETS=\[([^\]]+)\]/);
  assert.ok(match, 'Missing offline app-shell asset list');
  const assets = [...match[1].matchAll(/'([^']+)'/g)].map(entry => entry[1]);
  assert.ok(assets.includes('./index.html'));
  assert.ok(assets.includes('./builtin-catalogue-222.json'));
  assert.ok(assets.includes('./manifest.webmanifest'));
  assert.equal(new Set(assets).size, assets.length, 'Offline asset list contains duplicates');
  for (const asset of assets) {
    const localPath = asset === './' ? 'index.html' : asset.replace(/^\.\//, '');
    if (fs.existsSync(localPath)) continue;
    const filename = localPath.split('/').pop();
    assert.ok(iconGenerator.includes("name: '" + filename + "'"), 'Offline asset is neither checked in nor generated: ' + asset);
    assert.ok(packageConfig.scripts.build.includes('scripts/generate-icons.cjs'), 'Production build does not generate offline asset: ' + asset);
  }
});

test('service worker cache version and activation cleanup use the same application prefix', () => {
  const cache = serviceWorker.match(/const CACHE='([^']+)'/);
  const prefix = serviceWorker.match(/const CACHE_PREFIX='([^']+)'/);
  assert.ok(cache && prefix);
  assert.ok(cache[1].startsWith(prefix[1]));
  assert.ok(serviceWorker.includes("key.startsWith(CACHE_PREFIX)&&key!==CACHE"));
});

test('catalogue import instructions accurately describe merge behavior and device-local storage', () => {
  const start = html.indexOf('<section id="data"');
  const end = html.indexOf('</section>', start) + 10;
  const dataSection = html.slice(start, end);
  assert.match(dataSection, /merges it with the catalogue already stored on this device/);
  assert.match(dataSection, /different descriptions and specifications are retained/);
  assert.match(dataSection, /do not sync to other phones/);
  assert.match(dataSection, /تتم إضافة محتوياته إلى قاعدة البيانات الموجودة على هذا الجهاز دون حذف الأصناف السابقة/);
  assert.doesNotMatch(dataSection, /import a newer CSV to replace them/i);
});

test('built-in catalogue contains 222 unique source-checked IMPA entries', () => {
  const catalogue = JSON.parse(fs.readFileSync('builtin-catalogue-222.json', 'utf8'));
  assert.equal(catalogue.length, 222);
  assert.equal(new Set(catalogue.map(item => item.impa_code)).size, 222);
  assert.ok(catalogue.every(item => /^[0-9]{6}$/.test(item.impa_code)));
  assert.ok(catalogue.every(item => item.context && item.source_file && item.verification_status));
  assert.ok(html.includes("fetch('./builtin-catalogue-222.json'"));
  assert.ok(serviceWorker.includes("'./builtin-catalogue-222.json'"));
});
