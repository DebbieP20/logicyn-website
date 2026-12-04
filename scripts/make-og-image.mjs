// Makes the picture shown when the site is shared (Facebook, LinkedIn, WhatsApp…):
// the light logo on brand green, 1200×630. Run: node scripts/make-og-image.mjs
import sharp from "sharp";

const W = 1200;
const H = 630;
const background = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#1d4a3f"/>
      <stop offset="1" stop-color="#0f2c25"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  <rect x="0" y="${H - 14}" width="${W}" height="14" fill="#527A61"/>
</svg>`);

const logo = await sharp("public/brand/logicyn-logo-light.png").resize({ width: 860 }).toBuffer();
const { height } = await sharp(logo).metadata();

await sharp(background)
  .composite([{ input: logo, left: Math.round((W - 860) / 2), top: Math.round((H - height) / 2) - 6 }])
  .png({ compressionLevel: 9 })
  .toFile("public/og/logicyn.png");
console.log("public/og/logicyn.png");
