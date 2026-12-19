// Generates app-screen mockup images (webp) for projects that have no real screenshot.
// Colors/themes follow each project's category. No numbers or invented stats are drawn.
import sharp from "sharp";

const W = 900, H = 560;
const cfgs = {
  jumpeezz: { bg: ["#0f2a3d", "#1d6f8f"], accent: "#ffb347", screen: "#0c1b28", text: "#ffffff", sub: "#8fb3c6", kind: "ring", title: "Jump Session", tags: ["BLE", "Live"] },
  "study-connect": { bg: ["#2b3a8f", "#6d83f2"], accent: "#ffd166", screen: "#f4f6ff", text: "#1d2550", sub: "#6b74a8", kind: "chat", title: "Study Groups", tags: ["Chat", "Friends"] },
  "todo-list": { bg: ["#efe9ff", "#c6b6ff"], accent: "#7a5cff", screen: "#ffffff", text: "#2a2350", sub: "#8b84b3", kind: "list", title: "My Tasks", tags: ["Today", "Done"] },
  paigham: { bg: ["#0b3b36", "#1fa58f"], accent: "#b8f5e6", screen: "#f2fffc", text: "#0d3b35", sub: "#5f9a91", kind: "bars", title: "SMS Panel", tags: ["Queue", "Reports"] },
  blt: { bg: ["#1b1b1b", "#f2b705"], accent: "#f2b705", screen: "#fffbea", text: "#231d00", sub: "#8c7b2a", kind: "map", title: "Bus Tracker", tags: ["GPS", "ETA"] },
  "smart-glasses": { bg: ["#14161c", "#3b4a63"], accent: "#52d6ff", screen: "#10131a", text: "#ffffff", sub: "#8b97ab", kind: "camera", title: "Smart Glasses", tags: ["Camera", "Gallery"] },
};

const rr = (x, y, w, h, r, fill, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`;

function widget(c, x, y, w) {
  const cx = x + w / 2;
  switch (c.kind) {
    case "ring":
      return `<circle cx="${cx}" cy="${y + 70}" r="52" fill="none" stroke="${c.sub}" stroke-opacity=".3" stroke-width="12"/><circle cx="${cx}" cy="${y + 70}" r="52" fill="none" stroke="${c.accent}" stroke-width="12" stroke-linecap="round" stroke-dasharray="210 330" transform="rotate(-90 ${cx} ${y + 70})"/>${rr(cx - 16, y + 56, 32, 28, 8, c.accent)}`;
    case "chat":
      return rr(x + 14, y + 10, w * 0.6, 28, 14, "#dfe4ff") + rr(x + w - 14 - w * 0.55, y + 46, w * 0.55, 28, 14, c.accent) + rr(x + 14, y + 82, w * 0.5, 28, 14, "#dfe4ff") + rr(x + w - 14 - w * 0.4, y + 118, w * 0.4, 22, 11, c.accent);
    case "list":
      return [0, 1, 2].map((i) => `<circle cx="${x + 26}" cy="${y + 22 + i * 44}" r="10" fill="${i === 0 ? c.accent : "none"}" stroke="${c.accent}" stroke-width="3"/>` + rr(x + 48, y + 14 + i * 44, w - 70 - i * 20, 16, 8, "#e5e0fa")).join("");
    case "pulse":
      return `<path d="M${x + 14} ${y + 80} h${w * 0.2} l12 -40 l18 76 l14 -60 l10 24 h${w * 0.3}" fill="none" stroke="${c.accent}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` + rr(x + 14, y + 130, w - 28, 10, 5, "#17405a");
    case "calendar": {
      let s = "";
      for (let r = 0; r < 3; r++) for (let q = 0; q < 5; q++) s += rr(x + 14 + q * ((w - 28) / 5), y + 8 + r * 38, (w - 28) / 5 - 6, 30, 10, r === 1 && q === 2 ? c.accent : "#f3e2da");
      return s;
    }
    case "bars":
      return [50, 90, 70, 120, 100, 60].map((h, i) => rr(x + 16 + i * ((w - 32) / 6), y + 140 - h, (w - 32) / 6 - 8, h, 8, i === 3 ? "#1fa58f" : "#bfeee4")).join("");
    case "map":
      return rr(x + 10, y + 4, w - 20, 140, 16, "#f6edc4") + `<path d="M${x + 24} ${y + 120} C ${x + 70} ${y + 40}, ${x + w - 80} ${y + 130}, ${x + w - 30} ${y + 30}" stroke="${c.accent}" stroke-width="6" fill="none" stroke-dasharray="2 12" stroke-linecap="round"/><circle cx="${x + w - 30}" cy="${y + 30}" r="12" fill="#231d00"/><circle cx="${x + 24}" cy="${y + 120}" r="9" fill="${c.accent}"/>`;
    case "camera":
      return `<circle cx="${cx}" cy="${y + 66}" r="46" fill="none" stroke="${c.accent}" stroke-width="5"/><circle cx="${cx}" cy="${y + 66}" r="32" fill="${c.accent}"/>` + rr(x + 14, y + 128, w - 28, 12, 6, "#1d2430") + rr(x + 14, y + 128, (w - 28) * 0.65, 12, 6, c.accent);
  }
}

function phone(c, x, y, w, h, opacity = 1) {
  const sx = x + 10, sy = y + 10, sw = w - 20, sh = h - 20;
  const rows = [0, 1, 2].map((i) => rr(sx + 14, sy + 250 + i * 46, sw - 28, 36, 12, c.text, `fill-opacity=".07"`) + rr(sx + 24, sy + 262 + i * 46, sw * 0.45, 10, 5, c.sub, `fill-opacity=".7"`)).join("");
  return `<g opacity="${opacity}">
    ${rr(x + 8, y + 18, w, h, 40, "#000", `fill-opacity=".25" filter="url(#blur)"`)}
    ${rr(x, y, w, h, 40, "#e9edf2")}
    ${rr(sx, sy, sw, sh, 32, c.screen)}
    ${rr(x + w / 2 - 34, sy + 8, 68, 16, 8, "#111")}
    <text x="${sx + 18}" y="${sy + 58}" font-family="-apple-system, Helvetica, Arial, sans-serif" font-size="22" font-weight="700" fill="${c.text}">${c.title}</text>
    ${widget(c, sx + 4, sy + 80, sw - 8)}
    ${rows}
    ${rr(sx + 14, sy + sh - 62, sw - 28, 44, 22, c.accent)}
    <path d="M${x + w * 0.18} ${y + 14} L${x + w * 0.5} ${y + 10}" stroke="#fff" stroke-opacity=".0"/>
  </g>`;
}

function svg(c) {
  const chips = c.tags.map((t, i) => {
    const cw = 20 + t.length * 11;
    return `<g>${rr(70, 150 + i * 62, cw, 40, 20, "#fff", `fill-opacity=".2" stroke="#fff" stroke-opacity=".6"`)}<text x="${70 + cw / 2}" y="${176 + i * 62}" text-anchor="middle" font-family="-apple-system, Helvetica, Arial, sans-serif" font-size="18" font-weight="600" fill="#fff">${t}</text></g>`;
  }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c.bg[0]}"/><stop offset="1" stop-color="${c.bg[1]}"/></linearGradient>
    <radialGradient id="glow" cx=".72" cy=".35" r=".6"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <filter id="blur"><feGaussianBlur stdDeviation="14"/></filter>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/><rect width="${W}" height="${H}" fill="url(#glow)"/>
  ${chips}
  ${phone(c, 395, 120, 190, 400, 0.75)}
  ${phone(c, 700, 150, 190, 400, 0.75)}
  ${phone(c, 520, 36, 220, 470)}
  </svg>`;
}

for (const [name, c] of Object.entries(cfgs)) {
  await sharp(Buffer.from(svg(c))).webp({ quality: 82 }).toFile(`public/projects/${name}.webp`);
  console.log("made", name);
}
