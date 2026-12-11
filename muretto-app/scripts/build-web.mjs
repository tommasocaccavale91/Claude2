// Prepara la cartella www/ per l'app Android partendo da ../muretto/index.html (la stessa pagina della versione web).
import { readFileSync, writeFileSync, mkdirSync, cpSync, rmSync } from 'node:fs';
const out = 'www';
rmSync(out, { recursive:true, force:true });
mkdirSync(out, { recursive:true });
let html = readFileSync('../muretto/index.html', 'utf8');
html = html.replace(/<link rel="preconnect"[^>]*>\n?/g, '')
  .replace(/<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com[^>]*>/, '<link rel="stylesheet" href="fonts/fonts.css">')
  .replace('<div id="app"></div>', '<div id="app"></div>\n<script src="capacitor.js"></script>\n<script src="config.js"></script>\n<script src="native.js"></script>');
if (!html.includes('fonts/fonts.css')) throw new Error('Link ai Google Fonts non trovato in muretto/index.html');
if (!html.includes('native.js')) throw new Error('<div id="app"></div> non trovato in muretto/index.html');
// La versione web riceve dal sito la cornice della pagina (doctype, margini per la barra di stato): nell'app la aggiungiamo qui.
const frame = '<!doctype html>\n<html lang="it">\n<head>\n<meta charset="utf-8">\n<style>:root{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}html,body{margin:0}[hidden]{display:none!important}</style>\n';
writeFileSync(`${out}/index.html`, frame + html + '\n</html>\n');
cpSync('assets/fonts', `${out}/fonts`, { recursive:true });
cpSync('node_modules/@capacitor/core/dist/capacitor.js', `${out}/capacitor.js`);
cpSync('native/config.js', `${out}/config.js`);
cpSync('native/native.js', `${out}/native.js`);
console.log('www/ pronta');
