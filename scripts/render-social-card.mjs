// Rebuild the sharing card from local artwork and the app's pinned fonts.
// Production builds use the checked-in PNG.
import { readFile, writeFile } from "node:fs/promises";
import { chromium } from "@playwright/test";

const data = async (path, type) => `data:${type};base64,${(await readFile(new URL(path, import.meta.url))).toString("base64")}`;
const [title, body, pencil, winter] = await Promise.all([
  data("../node_modules/@fontsource/fredoka/files/fredoka-latin-700-normal.woff2", "font/woff2"),
  data("../node_modules/@fontsource/nunito/files/nunito-latin-800-normal.woff2", "font/woff2"),
  data("../public/brand/pencil.webp", "image/webp"),
  data("../public/christmas/art/winter.webp", "image/webp"),
]);
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.setContent(`<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><title>Trazolino Christmas</title>
    <style>
      @font-face { font-family: Fredoka; font-weight: 700; src: url("${title}"); }
      @font-face { font-family: Nunito; font-weight: 800; src: url("${body}"); }
      * { box-sizing: border-box; }
      body { margin: 0; width: 1200px; height: 630px; background: white; color: #0a2143; text-align: center; font: 700 50px/1 Fredoka; }
      header { height: 102px; display: flex; align-items: center; justify-content: center; letter-spacing: -1px; }
      header img { width: 116px; margin: 0 -10px 2px -20px; }
      main { position: relative; display: grid; place-items: center; }
      .winter, h1 { grid-area: 1 / 1; }
      .winter { width: 1200px; }
      h1 { position: relative; margin: -35px 0 0; font: 700 82px/.98 Fredoka; letter-spacing: -2px; }
      h1 span { display: block; color: #e12336; font-size: 99px; }
      h1::after { content: ""; position: absolute; top: 103%; left: 15%; width: 70%; height: 30px;
        border-top: 10px solid #ffcf23; border-radius: 50%; transform: rotate(-1deg); }
      footer { margin: 34px 0 0; font: 800 32px/1.3 Nunito; }
      strong { display: block; margin-bottom: 10px; color: #105b43; font: 700 43px/1.08 Fredoka; }
    </style></head><body>
    <header><img src="${pencil}" alt="">Trazolino</header>
    <main>
      <img class="winter" src="${winter}" alt="">
      <h1>Let’s draw <span>Christmas!</span></h1>
    </main>
    <footer><strong>30 drawing lessons for kids and grown-ups</strong>Watch here and draw together on paper.</footer>
    </body></html>`);
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map(image => image.decode()));
  });
  const output = new URL("../public/brand/social-card.png", import.meta.url);
  await writeFile(output, await page.screenshot());
  console.log(`Rendered ${output.pathname} (1200 × 630)`);
} finally {
  await browser.close();
}
