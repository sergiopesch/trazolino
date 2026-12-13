// Draw catalogue cards from the exact paths, paint contours and outlines in
// the teaching reference. Only the pastel paper and snow are decorative.
import { chromium } from "@playwright/test";
import { createServer } from "vite";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import { writeFile } from "node:fs/promises";
import beginner from "../src/christmas/beginner.js";
import intermediate from "../src/christmas/intermediate.js";
import expert from "../src/christmas/expert.js";

async function paintCard({ svg, index }) {
  const paper = document.createElement("canvas");
  const scale = 2;
  paper.width = scale * 508;
  paper.height = scale * 337;
  const ctx = paper.getContext("2d");
  ctx.scale(scale, scale);
  let seed = 9248 + index;
  const rand = () => ((seed = Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const colours = ["#bdeed5", "#b8e1ff", "#ffd2e1", "#ffedb0", "#ffdbc5", "#dcd8ff"];
  ctx.fillStyle = colours[[0, 1, 2, 3, 4, 1, 5][index % 7]];
  ctx.fillRect(0, 0, 508, 337);
  ctx.lineCap = "round";
  for (let i = 0; i < 4100; i++) {
    const x = 630 * rand() - 105, y = 460 * rand();
    ctx.lineWidth = .45 + 5 * rand();
    ctx.strokeStyle = i % 7 ? "rgba(255,255,255,.076)" : "rgba(134,73,53,.027)";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 40 + 70 * rand(), y - 60 - 60 * rand());
    ctx.stroke();
  }
  for (let i = 0; i < 72; i++) {
    ctx.fillStyle = "rgba(255,255,255,.68)";
    ctx.beginPath();
    ctx.arc(508 * rand(), 337 * rand(), rand() * 3.1 + .4, 0, 2 * Math.PI);
    ctx.fill();
  }
  for (const [x, y, size] of [[63, 175, 15], [428, 66, 18], [469, 122, 9], [83, 271, 10], [442, 259, 13]]) {
    ctx.save();
    ctx.translate(x + 16 * rand(), y + 18 * rand());
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#ffffffdf";
    ctx.rotate(rand() / 3);
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      ctx.rotate(Math.PI / 4);
      ctx.moveTo(-size, 0);
      ctx.lineTo(size, 0);
    }
    ctx.stroke();
    ctx.restore();
  }
  const picture = new Image();
  picture.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  await picture.decode();
  const place = () => ctx.drawImage(picture, 78, 11, 352, 308);
  ctx.save();
  ctx.shadowColor = "#48251536";
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 9;
  place();
  ctx.restore();
  return paper.toDataURL("image/webp", .95).split(",")[1];
}

const vite = await createServer({
  configFile: false, server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true }, esbuild: { jsx: "automatic" },
});
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
try {
  const { Artwork } = await vite.ssrLoadModule("/src/christmas/Artwork.jsx");
  const page = await browser.newPage();
  for (const [index, lesson] of [...beginner, ...intermediate, ...expert].entries()) {
    const svg = renderToStaticMarkup(createElement(Artwork, { lesson }))
      .replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" width="704" height="616" ');
    const bytes = await page.evaluate(paintCard, { svg, index });
    const number = String(index + 1).padStart(2, "0");
    await writeFile("public/christmas/art/" + number + ".webp", Buffer.from(bytes, "base64"));
  }
} finally {
  await browser.close();
  await vite.close();
}
