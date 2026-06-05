const fs = require('fs');
const path = require('path');

const ROOT = process.cwd();
const secretPatterns = [
  { name: 'Supabase secret key', re: /\bsb_secret_[A-Za-z0-9._-]{10,}\b/g },
  { name: 'Supabase service role env assignment', re: /(?:SUPABASE_SERVICE_ROLE_KEY|SERVICE_ROLE_KEY)\s*=\s*['\"]?[A-Za-z0-9._-]{20,}/g }
];
const skipDirs = new Set(['.git', 'node_modules', '.vercel']);
const skipExt = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif', '.ico', '.zip']);
let hits = [];

function walk(dir) {
  for (const item of fs.readdirSync(dir)) {
    const p = path.join(dir, item);
    const stat = fs.statSync(p);
    if (stat.isDirectory()) {
      if (!skipDirs.has(item)) walk(p);
      continue;
    }
    if (skipExt.has(path.extname(item).toLowerCase())) continue;
    const rel = path.relative(ROOT, p).replace(/\\/g, '/');
    const text = fs.readFileSync(p, 'utf8');
    for (const pattern of secretPatterns) {
      pattern.re.lastIndex = 0;
      if (pattern.re.test(text)) hits.push(`${rel}: ${pattern.name}`);
    }
  }
}
walk(ROOT);
if (hits.length) {
  console.error('Secret scan failed:\n' + hits.join('\n'));
  process.exit(1);
}
console.log('Secret scan OK');
