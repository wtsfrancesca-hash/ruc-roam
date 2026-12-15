import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Script } from 'node:vm';
import { stops } from '../src/scene/stops.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = name => readFileSync(join(root, name), 'utf8');
const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const offline = read('index.html');
const web = read('dist/index.html');

test('The two browsing modes use the same 14 stops, in order', () => {
  const rows = JSON.parse(web.match(/window\.tourPhotos=(.+?);window\.tourPhotos/)[1]);
  assert.equal(rows.length, 14);
  assert.equal(stops.length, 14);
  assert.equal(rows[0][0], '人大东门');
  assert.equal(rows.at(-1)[0], '人大西门');
  for (const [i, row] of rows.entries()) {
    assert.deepEqual([row[0], row[1], row[3]], [stops[i][0], stops[i][1], stops[i][4]]);
    const first = stops[i][2];
    assert.ok(first.length === 7 && first.every(Number.isFinite), row[0]);
    assert.ok(row[4] && row[7] && row[8], row[0]);
    assert.equal(!!row[5], i === 4 || i === 5);
  }
  const views = [...web.matchAll(/views\/([0-9dpz]+\.webp)/g)].map(m => m[1]);
  assert.equal(views.length, 64);
  assert.deepEqual(views.sort(), readdirSync(join(root, 'dist/views')).filter(n => n.endsWith('.webp')).sort());
});

test('All 69 images, fonts and audio files are embedded intact in the offline page', () => {
  const files = [...readdirSync(join(root, 'dist/views')).filter(n => n.endsWith('.webp')).map(n => 'views/' + n),
    'RucRoman.woff', 'RucTitle.woff', 'music.mp3', 'ruc.png', 'sky.webp'];
  const expected = files.map(file => digest(readFileSync(join(root, 'dist', file))));
  const embedded = [...offline.matchAll(/data:(?:image\/(?:png|webp)|font\/woff|audio\/mpeg);base64,([\w+/=]+)/g)];
  assert.equal(embedded.length, 69);
  assert.deepEqual(embedded.map(m => digest(Buffer.from(m[1], 'base64'))).sort(), expected.sort());
  assert.doesNotMatch(offline, /(?:tour\.js\?v=|views\/p?\d+z?d?\.webp|(?:src=|url\()["']?https?:)/i);
});

test('Both script bundles parse and the interactive runtime is identical', () => {
  const scripts = html => [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
  const local = scripts(offline);
  assert.equal(local.length, 2);
  const online = read('dist/tour.js');
  for (const code of [...local, ...scripts(web), online]) new Script(code);
  assert.equal(digest(local[1].replace(/data:image\/webp;base64,[\w+/=]+/, 'sky.webp')), digest(online));
  assert.match(online, /window\.startCampus=/);
  assert.match(online, /SPDX-License-Identifier: MIT/);
});

test('Documentation images, source links and station links resolve', () => {
  for (const path of ['README.md', 'CREDITS.md', 'preview/README.md']) {
    const seen = new Set();
    for (const [, target] of read(path).matchAll(/\]\(([^)\n]+)\)/g)) {
      if (target.startsWith('https://ruc3d.netlify.app/?')) {
        const query = new URL(target).searchParams;
        const n = Number(query.get('spot'));
        assert.ok(Number.isInteger(n) && n >= 1 && n <= stops.length, target);
        if (query.has('time')) assert.ok(['day', 'dusk', 'both'].includes(query.get('time')), target);
        if (query.has('detail')) assert.ok([5, 6].includes(n), target);
        seen.add(n);
      } else if (!target.startsWith('https://')) {
        assert.ok(existsSync(join(root, dirname(path), target)), path + ' → ' + target);
      }
    }
    if (path !== 'CREDITS.md') assert.equal(seen.size, 14);
  }
});
