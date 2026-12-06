'use strict';
const fs = require('node:fs');
const vm = require('node:vm');

const pages = ['index.html', 'pair.html', 'qr.html'];
let checked = 0;
for (const page of pages) {
  const html = fs.readFileSync(page, 'utf8');
  const scripts = html.matchAll(/<script\\b([^>]*)>([\\s\\S]*?)<\\/script>/gi);
  for (const match of scripts) {
    const attrs = match[1] || '';
    const source = match[2] || '';
    if (/\\bsrc\\s*=/.test(attrs) || !source.trim()) continue;
    new vm.Script(source, { filename: page });
    checked++;
  }
}
new vm.Script(fs.readFileSync('config.js', 'utf8'), { filename: 'config.js' });
checked++;
console.log(`Checked ${checked} embedded/config JavaScript block(s).`);
