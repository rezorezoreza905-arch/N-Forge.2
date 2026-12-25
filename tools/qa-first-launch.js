const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'web/index.html'), 'utf8');
const app = fs.readFileSync(path.join(root, 'web/app.js'), 'utf8');
const i18n = fs.readFileSync(path.join(root, 'web/i18n.js'), 'utf8');

const checks = [
  ['HTML entry point exists', html.includes('<div id="app"></div>')],
  ['English is the default language', /localStorage\.getItem\(['"]nforge-language['"]\)\s*\|\|\s*['"]en['"]/.test(i18n) || /defaultLanguage\s*=\s*['"]en['"]/.test(i18n)],
  ['Connection board multi-select module is loaded', html.includes('board-selection.js')],
  ['No sample Lovecraft workspace is auto-created', !/createDefaultProject\(['"]lovecraft['"]\)/i.test(app)],
  ['Backup and restore features are present', /backup/i.test(app) && /restore/i.test(app)],
];

let failed = 0;
for (const [label, passed] of checks) {
  console.log((passed ? 'PASS' : 'FAIL') + '  ' + label);
  if (!passed) failed++;
}
if (failed) process.exitCode = 1;
