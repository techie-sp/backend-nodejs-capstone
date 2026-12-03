// Minimal lint: syntax-check every JS file in the project.
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const skip = new Set(['node_modules', '.git']);
function walk(dir, out = []) {
  for (const f of fs.readdirSync(dir)) {
    if (skip.has(f)) continue;
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) walk(p, out);
    else if (p.endsWith('.js') && !p.includes(path.join('public', ''))) out.push(p);
  }
  return out;
}
let failed = false;
for (const file of walk('.')) {
  try {
    execFileSync('node', ['--check', file], { stdio: 'pipe' });
    console.log('OK   ' + file);
  } catch (e) {
    failed = true;
    console.error('FAIL ' + file + '\n' + e.stderr);
  }
}
process.exit(failed ? 1 : 0);
