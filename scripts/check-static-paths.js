
const fs = require('fs');
const path = require('path');
const required = [
  'index.html',
  'asset/scriprt/css/raaan.css',
  'asset/scriprt/js/pagereader/reader.js',
  'asset/scriprt/js/pageauthor/author.js',
  'asset/img/home/bannerhome.png',
  'public/page/pagereader/home.html',
  'public/page/pagereader/deskripsi.html',
  'public/page/pagereader/favorit.html',
  'public/page/pagereader/history.html',
  'public/page/pageauthor/home.html',
  'public/page/pageauthor/editor.html',
  'public/page/styleau/chat.html'
];
let failed = false;
for (const file of required) {
  if (!fs.existsSync(path.join(process.cwd(), file))) {
    console.error(`Missing: ${file}`);
    failed = true;
  }
}
if (failed) process.exit(1);
console.log('Static path check passed.');
