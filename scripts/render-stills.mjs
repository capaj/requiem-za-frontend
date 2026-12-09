import { chromium } from 'playwright-core';
import { mkdir, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { beats } from '../src/beats.js';

// Capture from the same player, camera and resting pose used on the projector.
// Name stills on the command line (crt, field-0.5, …) to refresh only those.
const only = new Set(process.argv.slice(2));
const browser = await chromium.launch({
  ...(process.env.CHROME_BIN ? {executablePath: process.env.CHROME_BIN} : {channel: 'chrome'}),
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--disable-domain-blocking-for-3d-apis'],
});
try {
  const page = await browser.newPage({viewport: {width: 1440, height: 900}, reducedMotion:'reduce'});
  const stillsOnly = `
    html,body,#player,#stage{background:transparent!important}
    #player:before,.mast,.foot,#clock,#copy,.sun,.dots{visibility:hidden!important}
  `;
  await page.goto(pathToFileURL(resolve('index.html')).href);
  await page.addStyleTag({content: stillsOnly});
  await mkdir('src/stills', {recursive: true});
  const done = new Set();
  for (const [index, beat] of beats.entries()) {
    await page.evaluate(n => {location.hash = n;}, index+1);
    await page.waitForFunction(n => parseInt(document.querySelector('#count').textContent) === n, index+1);
    const key = await page.locator('#visual').getAttribute('data-subject');
    if (!key || key.startsWith('portrait')) continue;
    const name = key === 'field' ? 'field-' + beat.progress : key;
    if (done.has(name) || (only.size && !only.has(name))) continue;
    done.add(name);
    if (!(await page.locator('#viewport canvas').isVisible())) {
      // Software renderers can lose the WebGL context after many scenes.
      // A fresh document starts again with only the current scene.
      await page.reload();
      await page.addStyleTag({content: stillsOnly});
      await page.waitForFunction(n => parseInt(document.querySelector('#count').textContent) === n, index+1);
    }
    if (!(await page.locator('#viewport canvas').isVisible())) {
      throw Error('K vykreslení záložních záběrů je potřeba WebGL.');
    }
    const png = await page.locator('#viewport').screenshot({omitBackground:true});
    const webp = await page.evaluate(async data => {
      const img = new Image();
      img.src = 'data:image/png;base64,' + data;
      await img.decode();
      const canvas = document.createElement('canvas');
      canvas.width = img.width; canvas.height = img.height;
      canvas.getContext('2d').drawImage(img,0,0);
      return canvas.toDataURL('image/webp', .91).split(',')[1];
    }, png.toString('base64'));
    await writeFile('src/stills/' + name + '.webp',Buffer.from(webp,'base64'));
  }
} finally {
  await browser.close();
}
