const fs = require('node:fs');
const path = require('node:path');
const out = path.join(__dirname, 'app');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out);
fs.cpSync('../icons', 'app/icons', { recursive: true });
fs.cpSync('demos', 'app/demos', { recursive: true });
for (const name of ['../engine.js', 'controls.js', 'collection.js', 'LICENSE-Lucide.txt', 'PRIVACY-RU.md']) {
  fs.copyFileSync(name, path.join(out, path.basename(name)));
}
// Keep the browser edition's fonts, PWA registration and inline scripts out of Electron.
const html = fs.readFileSync('../index.html', 'utf8');
const parts = html.match(/<script src="engine.js"><\/script>\s*<script>([\s\S]*?)<\/script>/);
if (!parts || !parts[1].includes('P.boot()')) throw new Error('Desktop entry point changed');
fs.writeFileSync('app/boot.js', parts[1]);
const policy = "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data:; media-src 'self' blob:; base-uri 'none'; form-action 'none'";
const head = html.slice(0, parts.index)
  .replace(/<link[^>]*(fonts\.googleapis\.com|manifest\.webmanifest)[^>]*>/g, '')
  .replace('<head>', '<head>\n<meta http-equiv="Content-Security-Policy" content="'+policy+'">');
const scripts = ['demos/metadata','engine','controls','collection','boot'].map(name=>'<script src="'+name+'.js"></script>');
fs.writeFileSync('app/index.html', head+scripts.join('\n')+'\n</body></html>');
