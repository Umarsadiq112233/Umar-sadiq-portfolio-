// Builds every photo asset from scripts/photo.webp: hero portrait, share image and favicons.
import { writeFileSync } from "node:fs";
import sharp from "sharp";
const SRC = "scripts/photo.webp"; // 1254x1254

// Hero portrait: extra background above and beside, so the round frame does not clip the hair.
const padded = await sharp(SRC).extend({ top: 180, left: 90, right: 90, extendWith: "copy" }).png().toBuffer();
await sharp(padded).resize(600, 600).webp({ quality: 85 }).toFile("public/umar-sadiq.webp");

// Favicons: the face in a circle. Browsers ignore CSS on favicons, so the corners are transparent in the file itself.
const face = await sharp(SRC).extract({ left: 212, top: 15, width: 830, height: 830 }).png().toBuffer();
const circle = async (n) => sharp(await sharp(face).resize(n, n).png().toBuffer())
  .composite([{ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${n}" height="${n}"><circle cx="${n / 2}" cy="${n / 2}" r="${n / 2}"/></svg>`), blend: "dest-in" }])
  .png().toBuffer();
writeFileSync("public/favicon.png", await circle(512));

// favicon.ico: PNG entries at the usual tab sizes.
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map(circle));
const head = Buffer.alloc(6 + 16 * sizes.length);
head.writeUInt16LE(1, 2);
head.writeUInt16LE(sizes.length, 4);
let offset = head.length;
sizes.forEach((n, i) => {
  const at = 6 + 16 * i;
  head.writeUInt8(n, at);
  head.writeUInt8(n, at + 1);
  head.writeUInt16LE(1, at + 4);
  head.writeUInt16LE(32, at + 6);
  head.writeUInt32LE(pngs[i].length, at + 8);
  head.writeUInt32LE(offset, at + 12);
  offset += pngs[i].length;
});
writeFileSync("public/favicon.ico", Buffer.concat([head, ...pngs]));

// iOS ignores transparency: same circle on the site's theme colour.
await sharp({ create: { width: 180, height: 180, channels: 3, background: "#e8ebef" } })
  .composite([{ input: await circle(164), left: 8, top: 8 }])
  .png().toFile("public/apple-touch-icon.png");

// Share image: photo on the left, name and title on the right.
const photo = await sharp(SRC).resize(630, 630).png().toBuffer();
const fade = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><linearGradient id="f" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#232a38" stop-opacity="0"/><stop offset="1" stop-color="#232a38"/></linearGradient></defs><rect x="480" width="150" height="630" fill="url(#f)"/></svg>`);
const text = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" font-family="Helvetica, Arial, sans-serif"><text x="660" y="255" font-weight="bold" font-size="90" fill="#ffffff">Umar Sadiq</text><g font-size="38" fill="#d3d8e0"><text x="662" y="340">Flutter and Mobile App</text><text x="662" y="390">Developer in Islamabad</text></g></svg>`);
await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#232a38" } })
  .composite([{ input: photo, left: 0, top: 0 }, { input: fade }, { input: text }])
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile("public/og-image.jpg");
