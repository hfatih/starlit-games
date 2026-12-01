// Export the actual Canvas2D separations used by the print studio.
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
async function main() {
  const out = process.argv[2];
  if (!out) throw new Error('Çıktı klasörünü belirt.');
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch({ executablePath: process.env.BROWSER, headless: true });
  try {
    const page = await browser.newPage();
    for (const [group, name] of ['a', 'b', 'c'].entries()) {
      await page.addScriptTag({ path: path.join(__dirname, 'art-' + name + '.js') });
      for (let j = 0; j < 8; j++)
        for (let plate = 0; plate < 3; plate++) {
          const base64 = await page.evaluate(
            ([name, j, plate]) => {
              const draw = { a: () => PrintArtA, b: () => PrintArtB, c: () => PrintArtC }[name]()[
                j
              ];
              const canvas = document.createElement('canvas');
              canvas.width = canvas.height = 840;
              const ctx = canvas.getContext('2d');
              ctx.scale(2, 2);
              ctx.fillStyle = ctx.strokeStyle = 'black';
              draw(ctx, plate);
              return canvas.toDataURL('image/png').split(',')[1];
            },
            [name, j, plate],
          );
          fs.writeFileSync(
            path.join(out, group * 8 + j + '-' + plate + '.png'),
            Buffer.from(base64, 'base64'),
          );
        }
    }
  } finally {
    await browser.close();
  }
}
main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
