// Scarica una volta i caratteri usati dal gioco (Google Fonts) e li salva in assets/fonts, con il loro fonts.css.
// Nell'app non si dipende da internet: build-web.mjs copia questa cartella dentro l'app.
import { writeFileSync, mkdirSync } from 'node:fs';
const URL = 'https://fonts.googleapis.com/css2?family=Exo+2:ital,wght@0,700;0,800;1,700;1,800;1,900&family=Barlow:wght@400;500;600;700&family=Barlow+Condensed:wght@600;700&family=JetBrains+Mono:wght@500;700&display=swap';
const UA = 'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Mobile Safari/537.36';
const dir = 'assets/fonts'; mkdirSync(dir, { recursive: true });
let css = await (await fetch(URL, { headers:{ 'User-Agent':UA } })).text();
const blocks = css.split('}').filter(b => b.includes('src:')).map(b => b + '}');
let out = '', n = 0;
for (let b of blocks) {
  const sub = (b.match(/\/\* ([\w-]+) \*\//) || [])[1] || 'x';
  if (!['latin', 'latin-ext'].includes(sub)) continue;          // solo alfabeti latini: italiano e inglese
  const fam = b.match(/font-family: '([^']+)'/)[1].replace(/\s+/g, ''), st = b.match(/font-style: (\w+)/)[1], w = b.match(/font-weight: (\d+)/)[1];
  const url = b.match(/url\((https:[^)]+)\)/)[1], name = `${fam}-${w}${st === 'italic' ? 'i' : ''}-${sub}.woff2`;
  writeFileSync(`${dir}/${name}`, Buffer.from(await (await fetch(url)).arrayBuffer())); n++;
  out += b.replace(url, name).trim() + '\n';
}
writeFileSync(`${dir}/fonts.css`, out);
console.log(n + ' file di caratteri salvati');
