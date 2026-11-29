// Vite produces one classic-capable bundle. Use a deferred script at the HTML
// entry so local files never need an ES module fetch or a cross-origin request.
import { access, cp, mkdir, mkdtemp, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Script } from 'node:vm';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = join(root, 'dist');
const htmlPath = join(dist, 'index.html');
let scriptCount = 0;
let html = await readFile(htmlPath, 'utf8');
html = html.replace(/<script\b[^>]*\btype=["']module["'][^>]*>/gi, tag => {
  scriptCount++;
  return tag.replace(/\btype=["']module["']/i, 'defer');
}).replace(/\s+crossorigin(?:=["'][^"']*["'])?/gi, '');
if (scriptCount !== 1) throw new Error('Üretim sayfasında bir JavaScript giriş noktası bekleniyordu.');

for (const match of html.matchAll(/<(script|link)\b[^>]*?\b(?:href|src)=["']([^"']+)["']/gi)) {
  const path = resolve(dist, match[2]);
  await access(path);
  if (match[1] === 'script') new Script(await readFile(path, 'utf8'), {filename:path});
  if (path.endsWith('.css')) {
    const css = await readFile(path, 'utf8');
    for (const url of css.matchAll(/url\(\s*["']?([^)'"]+)["']?\s*\)/gi)) {
      if (!url[1].startsWith('data:')) await access(resolve(dirname(path), url[1].trim()));
    }
  }
}
await writeFile(htmlPath, html);
const licenses = join(dist, 'licenses');
await mkdir(licenses, {recursive:true});
for (const pkg of ['three', '@fontsource/archivo-black', '@fontsource/barlow-condensed', '@fontsource/ibm-plex-mono']) {
  await cp(join(root, 'node_modules', pkg, 'LICENSE'), join(licenses, pkg.split('/').at(-1) + '.txt'));
}
const staged = await mkdtemp(join(root, '.portable-'));
try {
  await cp(dist, staged, {recursive:true});
  const play = join(root, 'play');
  await rm(play, {recursive:true, force:true});
  await rename(staged, play);
} finally {
  await rm(staged, {recursive:true, force:true});
}
console.log('Çevrimdışı sürüm hazır: play/index.html');
