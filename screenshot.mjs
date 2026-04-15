import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';

const url = process.argv[2] || 'http://localhost:3000';
const label = process.argv[3] ? `-${process.argv[3]}` : '';
const dir = './temporary screenshots';

if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

// Auto-increment N
let n = 1;
while (fs.existsSync(path.join(dir, `screenshot-${n}${label}.png`))) n++;

const browser = await puppeteer.launch({
  headless: 'new',
  args: ['--no-sandbox', '--disable-setuid-sandbox'],
});
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });

// Scroll through entire page to trigger IntersectionObserver on all sections
await page.evaluate(async () => {
  await new Promise(resolve => {
    let pos = 0;
    const step = 600;
    const delay = 80;
    const interval = setInterval(() => {
      window.scrollTo(0, pos);
      pos += step;
      if (pos > document.body.scrollHeight + 1000) {
        clearInterval(interval);
        resolve();
      }
    }, delay);
  });
});
// Wait for all animations to complete
await new Promise(r => setTimeout(r, 1200));
// Scroll back to top for full-page screenshot
await page.evaluate(() => window.scrollTo(0, 0));
await new Promise(r => setTimeout(r, 300));

const file = path.join(dir, `screenshot-${n}${label}.png`);
await page.screenshot({ path: file, fullPage: true });
await browser.close();
console.log(`Saved: ${file}`);
