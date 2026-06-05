const fs = require('fs');
const path = require('path');

const files = [
  'asset/scriprt/js/pagereader/reader.js',
  'asset/scriprt/js/pageauthor/author.js',
  'asset/scriprt/jspageauthor/author.js'
];

let failed = false;

for (const file of files) {
  const full = path.join(process.cwd(), file);
  const src = fs.readFileSync(full, 'utf8');
  const checks = [
    ['bootRaaanAu function', /function\s+bootRaaanAu\s*\(/],
    ['bootRaaanAu call', /bootRaaanAu\s*\(\s*\)/],
    ['hideLoading function', /function\s+hideLoading\s*\(/],
    ['runtime error panel', /runtimeReport\s*\(/],
    ['load call', /load\s*\(\s*\)/],
    ['bindCommon call', /bindCommon\s*\(\s*\)/]
  ];
  for (const [label, pattern] of checks) {
    if (!pattern.test(src)) {
      console.error(`${file}: missing ${label}`);
      failed = true;
    }
  }
}
if (failed) process.exit(1);
console.log('Runtime bootstrap check passed.');
