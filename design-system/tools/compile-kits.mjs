// Compiles every ui_kits/*/*.jsx into a plain .js file next to it, so the UI kits open
// straight from disk (file://) with no server and no in-browser Babel.
// Edit the .jsx, then run:   npm i @babel/core @babel/preset-react && node tools/compile-kits.mjs
import fs from 'fs'; import path from 'path'; import * as babel from '@babel/core'; import presetReact from '@babel/preset-react';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
let n = 0;
for (const kit of fs.readdirSync(path.join(root, 'ui_kits'))) {
  const dir = path.join(root, 'ui_kits', kit);
  if (!fs.statSync(dir).isDirectory()) continue;
  for (const f of fs.readdirSync(dir)) {
    if (!f.endsWith('.jsx')) continue;
    const src = fs.readFileSync(path.join(dir, f), 'utf8');
    const out = babel.transformSync(src, { babelrc: false, configFile: false, compact: false,
      presets: [[presetReact, { runtime: 'classic' }]], filename: f }).code;
    fs.writeFileSync(path.join(dir, f.replace(/\.jsx$/, '.js')),
      `// GENERATED from ${f} by tools/compile-kits.mjs — edit the .jsx, not this file.\n${out}\n`);
    n++;
  }
}
console.log(`compiled ${n} files`);
