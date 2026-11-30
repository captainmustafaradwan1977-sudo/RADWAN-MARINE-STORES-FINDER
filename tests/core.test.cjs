const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const html = fs.readFileSync('index.html', 'utf8');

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

test('application keeps catalogue and requisition archive workflows wired', () => {
  for (const id of [
    'archiveSearch', 'archiveExport', 'archiveImport', 'archiveFile',
    'reqSelect', 'reqNew', 'reqSave', 'reqDelete',
    'restore', 'restoreFile', 'file', 'results'
  ]) assert.match(html, new RegExp('id="' + id + '"'), 'Missing UI element: ' + id);
  assert.match(html, /indexedDB\.open\(DB,1\)/);
  assert.match(html, /VISUALLY_CHECKED_AGAINST_SOURCE_PAGE/);
  assert.match(html, /!\/\^\\d\{6\}\$\//);
  assert.match(html, /function archiveRows\(\)/);
  assert.match(html, /function renderArchiveSearch\(\)/);
});
