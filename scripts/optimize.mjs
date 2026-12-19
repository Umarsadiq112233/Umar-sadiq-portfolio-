import sharp from "sharp";
const S = process.argv[2];
const jobs = [
  ["avatar.jpg", "public/umar.webp", { width: 600, height: 600 }],
  ["yollar.png", "public/projects/legal-ace.webp", { width: 900 }],
  ["yollor.jpg", "public/projects/campus-event-live.webp", { width: 900, height: 560 }],
  ["hero-me.png", "public/projects/hero-me.webp", { width: 900 }],
  ["career.PNG", "public/projects/career-coaching.webp", { width: 900 }],
];
for (const [src, out, size] of jobs) {
  const info = await sharp(`${S}/${src}`).resize({ ...size, fit: "cover", position: "top" }).webp({ quality: 80 }).toFile(out);
  console.log(out, info.width, info.height, info.size);
}
