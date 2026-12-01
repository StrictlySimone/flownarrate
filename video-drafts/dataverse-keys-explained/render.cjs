// Usage: node render.cjs [out.mp4]            full render
//        node render.mjs --stills t1,t2,...   PNG stills into ./stills
const { chromium } = require('playwright');
const { spawn } = require('node:child_process');
const { readFileSync, mkdirSync } = require('node:fs');
const path = require('node:path');

const dir = __dirname;
const cues = JSON.parse(readFileSync(path.join(dir, 'cues.json'), 'utf8'));
const FPS = 30, DURATION = 104;
(async () => {
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
await page.addInitScript(c => { window.CUES = c; }, cues);
const errors = [];
page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', e => errors.push(String(e)));
await page.goto('file://' + path.join(dir, 'scene.html'));
await page.evaluate(() => window.ready);

if (process.argv[2] === '--stills') {
  mkdirSync(path.join(dir, 'stills'), { recursive: true });
  for (const t of process.argv[3].split(',').map(Number)) {
    await page.evaluate(t => window.setTime(t), t);
    await page.screenshot({ path: path.join(dir, 'stills', `t${t}.png`) });
  }
} else {
  const out = process.argv[2] || path.join(dir, 'dataverse-keys-explained.mp4');
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-',
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = 0; i < DURATION * FPS; i++) {
    await page.evaluate(t => window.setTime(t), i / FPS);
    const buf = await page.screenshot({ type: 'png' });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
  }
  ff.stdin.end();
  await new Promise(r => ff.on('close', r));
}
await browser.close();
if (errors.length) { console.error('Console errors:', errors); process.exit(1); }
})();
