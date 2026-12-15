// Run from a checkout with Playwright and Chromium installed. No server needed.
const assert = require('node:assert/strict');
const { resolve } = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

const file = process.argv[2] || resolve(__dirname, '..', 'index.html');
const stops = '人大东门 校训石 求是楼 崇德楼 教二草坪 藏书馆 图书馆 国学馆 世纪馆 一勺池 百家廊 明德广场 明德红楼 人大西门'.split(' ');

async function gallery(page, portrait) {
  await page.setViewportSize(portrait ? { width: 390, height: 844 } : { width: 960, height: 540 });
  const tabs = page.locator('#ribbon button');
  assert.deepEqual(await tabs.evaluateAll(list => list.map(b => b.getAttribute('aria-label'))), stops);
  // Wait for both images to switch, even when the title updates immediately.
  const checkFrame = async label => {
    await page.waitForFunction(([label, portrait]) => {
      const day = document.getElementById('still');
      const dusk = document.getElementById('evening');
      return day.alt === label && day.src !== dusk.src && [day, dusk].every(img =>
        img.complete && img.naturalWidth > 0 && (img.naturalWidth < img.naturalHeight) === portrait);
    }, [label, portrait]);
  };
  for (let i = 0; i < stops.length; i++) {
    await tabs.nth(i).click();
    await checkFrame(stops[i]);
    assert.equal(await page.locator('#spotCN').textContent(), stops[i]);
    if (i === 4 || i === 5) {
      await page.locator('#extra9').click();
      await checkFrame(stops[i] + (i === 4 ? ' · 俯瞰草坪' : ' · 海棠特写'));
    }
  }
  await page.locator('#timePick [data-hour="both"]').click();
  const divider = page.locator('#division');
  await divider.waitFor({ state: 'visible' });
  await divider.press('Home');
  assert.equal(await divider.getAttribute('aria-valuenow'), '3');
  await divider.press('End');
  assert.equal(await divider.getAttribute('aria-valuenow'), '97');
  await page.locator('#timePick [data-hour="dusk"]').click();
  assert.equal(await page.locator('#boot').getAttribute('data-hour'), 'dusk');
  await page.locator('#timePick [data-hour="day"]').click();
  assert.equal(await page.locator('#boot').getAttribute('data-hour'), 'day');
  assert.equal(await page.locator('#portalStatus').textContent(), '');
  console.log('✓', portrait ? '竖屏' : '横屏', '十四景、两组特写、晴日和黄昏对照');
}

async function tour(page) {
  assert.equal(await page.locator('#planB span').textContent(), '轻量模式');
  await page.locator('#launch').click();
  await page.waitForFunction(() => !document.getElementById('tour9').inert ||
    !document.getElementById('launch').disabled, undefined, { timeout: 150000 });
  const status = await page.locator('#portalStatus').textContent();
  assert.equal(await page.locator('#tour9').getAttribute('inert'), null, status);
  await page.locator('#boot').waitFor({ state: 'hidden' });
  assert.equal(await page.locator('#title').textContent(), stops.at(-1));
  await page.keyboard.press('m');
  await page.locator('#map[open]').waitFor();
  const places = page.locator('#places button');
  assert.deepEqual((await places.allTextContents()).map(s => s.replace(/^\d+/, '')), stops);
  await places.nth(12).click();
  await page.locator('#title').filter({ hasText: '明德红楼' }).waitFor();
  await page.keyboard.press('v');
  await page.locator('body.air #tags button:visible').first().waitFor();
  assert.equal(await page.locator('#title').textContent(), '中关村校区');
  await page.keyboard.press('v');
  await page.locator('body:not(.air) #title').waitFor();
  assert.equal(await page.locator('#title').textContent(), '明德红楼');
  console.log('✓ WebGL 2、导览图选站、切换俯瞰并返回步行');
}

async function main() {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || undefined,
    args: ['--disable-dev-shm-usage', '--enable-unsafe-swiftshader', '--use-gl=angle', '--use-angle=swiftshader']
  });
  try {
    const page = await browser.newPage({ offline: true, reducedMotion: 'reduce' });
    const errors = [];
    page.setDefaultTimeout(45000);
    page.on('pageerror', e => errors.push(e.message));
    page.on('request', r => { if (/^https?:/.test(r.url())) errors.push(r.url()); });
    await page.goto(pathToFileURL(resolve(file)).href);
    await gallery(page, true);
    await gallery(page, false);
    await tour(page);
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
