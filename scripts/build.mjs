import { readFileSync, mkdirSync, writeFileSync, copyFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, dirname, extname } from 'node:path';
import { Script } from 'node:vm';
import { stops } from '../src/scene/stops.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = path => readFileSync(join(root, path), 'utf8');
const manifest = JSON.parse(read('src/scene/manifest.json'));

// Source fragments share a function scope. Keep declaration order and line breaks.
const tour = manifest.map(file => {
  const source = read('src/scene/' + file);
  return file === 'stops.js' ? source.replace(/^export /, '') : source;
}).join('');
new Script(tour, { filename: 'tour.js' });
if (/<\/script/i.test(tour)) throw Error('Escape the closing script tag in scene sources');

const resources = new Map();
for (const name of ['music.mp3', 'sky.webp', 'ruc.png', 'RucTitle.woff', 'RucRoman.woff']) {
  resources.set(name, 'art/' + name);
}

// The first landscape photo is already on the page. Reuse it in the gallery.
// The lawn and the old library each have a second pair of camera angles.
const photos = stops.map(([name, description, , , english], i) => {
  const view = suffix => {
    const file = (suffix.startsWith('p') ? 'p' : '') + i + suffix.replace('p', '') + '.webp';
    resources.set('views/' + file, 'preview/' + file);
    return 'views/' + file + '?v=13';
  };
  const close = i === 4 || i === 5;
  const landscape = view('');
  return [name, description, i ? landscape : '', english, view('p'),
    close ? view('z') : null, close ? view('pz') : null, view('d'), view('pd'),
    close ? view('zd') : null, close ? view('pzd') : null];
});
const rows = photos.map(row => '[' + row.map(val => JSON.stringify(val)).join(', ') + ']');
const gallery = 'window.tourPhotos=[' + rows.join(', ').replaceAll('<', '\\u003c') +
  '];window.tourPhotos[0][2]=document.getElementById("still").getAttribute("src");';

const mime = { '.woff': 'font/woff', '.mp3': 'audio/mpeg', '.webp': 'image/webp', '.png': 'image/png' };
const fontNotice = '<!--' + read('art/OFL.txt').replaceAll('--', '==') + '-->';

function render(offline) {
  const loader = offline ? '' : read('src/load-scene.js');
  const app = read('src/gallery.js').replace('/* @load-scene */\n', () => loader);
  const parts = new Map([
    ['/* @tour.css */\n', read('src/tour.css')],
    ['/* @gallery.css */\n', read('src/gallery.css')],
    ['<!-- @fonts -->', fontNotice],
    ['/* @landmarks */\n', read('src/landmarks.js')],
    ['/* @photos */', gallery],
    ['/* @gallery */', app],
    ['<!-- @tour -->', offline ? '\n<script>' + tour + '</script>' : '']
  ]);
  let html = read('src/page.html');
  for (const [marker, value] of parts) {
    if (!html.includes(marker)) throw Error('Missing placeholder ' + marker.trim());
    html = html.replace(marker, () => value);
  }
  if (!offline) return html;
  // Replace only local asset references. External attribution links stay clickable.
  return html.replace(/(?:views\/p?\d+z?d?\.webp|sky\.webp|ruc\.png|music\.mp3|Ruc(?:Roman|Title)\.woff)(?:\?v=\d+)?/g, ref => {
    const file = ref.split('?')[0];
    if (!resources.has(file)) throw Error('Missing resource: ' + file);
    const bytes = readFileSync(join(root, resources.get(file)));
    return 'data:' + mime[extname(file)] + ';base64,' + bytes.toString('base64');
  });
}

const web = join(root, 'dist');
mkdirSync(web, { recursive: true });
for (const [file, source] of resources) {
  const to = join(web, file);
  mkdirSync(dirname(to), { recursive: true });
  copyFileSync(join(root, source), to);
}
writeFileSync(join(web, 'tour.js'), tour);
writeFileSync(join(web, 'index.html'), render(false));
writeFileSync(join(root, 'index.html'), render(true));
console.log('Built index.html (offline) and dist/ (web), ' + stops.length + ' stops.');
