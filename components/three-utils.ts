import * as THREE from "three";

export function labelTexture(text: string, size = 256, font = 700) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  g.clearRect(0, 0, size, size);
  g.fillStyle = "#2a2e35";
  g.textAlign = "center";
  g.textBaseline = "middle";
  let fs = size * 0.22;
  g.font = `${font} ${fs}px -apple-system, Helvetica, Arial, sans-serif`;
  while (g.measureText(text).width > size * 0.8 && fs > 10) { fs -= 2; g.font = `${font} ${fs}px -apple-system, Helvetica, Arial, sans-serif`; }
  g.fillText(text, size / 2, size / 2);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export function screenTexture() {
  const w = 512, h = 1056;
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  const g = c.getContext("2d")!;
  const rr = (x: number, y: number, ww: number, hh: number, r: number) => { g.beginPath(); g.roundRect(x, y, ww, hh, r); };
  rr(0, 0, w, h, 64); g.clip();
  const bg = g.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, "#fbfbfd"); bg.addColorStop(0.6, "#e2e6ec"); bg.addColorStop(1, "#f3f4f7");
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  g.fillStyle = "#2a2e35"; rr(w / 2 - 70, 24, 140, 38, 19); g.fill();
  g.textAlign = "left"; g.fillStyle = "#565d69"; g.font = "500 26px -apple-system, Helvetica, Arial, sans-serif"; g.fillText("Welcome back", 40, 130);
  g.fillStyle = "#2a2e35"; g.font = "800 50px -apple-system, Helvetica, Arial, sans-serif"; g.fillText("Bull Fitness", 40, 190);
  g.lineWidth = 28; g.lineCap = "round";
  g.strokeStyle = "#d3d8e0"; g.beginPath(); g.arc(w / 2, 420, 140, 0, Math.PI * 2); g.stroke();
  g.strokeStyle = "#6b7480"; g.beginPath(); g.arc(w / 2, 420, 140, -Math.PI / 2, Math.PI * 0.9); g.stroke();
  g.fillStyle = "#3b4048"; rr(w / 2 - 50, 400, 100, 40, 12); g.fill(); rr(w / 2 - 70, 388, 18, 64, 8); g.fill(); rr(w / 2 + 52, 388, 18, 64, 8); g.fill();
  for (let i = 0; i < 3; i++) { g.fillStyle = "rgba(255,255,255,0.85)"; rr(40 + i * 150, 640, 130, 110, 28); g.fill(); g.strokeStyle = "#fff"; g.lineWidth = 3; g.stroke(); g.fillStyle = "#6b7480"; g.beginPath(); g.arc(105 + i * 150, 695, 18, 0, Math.PI * 2); g.fill(); }
  const btn = g.createLinearGradient(0, 800, 0, 890);
  btn.addColorStop(0, "#ffffff"); btn.addColorStop(1, "#d6dbe3");
  g.fillStyle = btn; rr(40, 800, w - 80, 90, 45); g.fill();
  g.fillStyle = "#2a2e35"; g.font = "700 34px -apple-system, Helvetica, Arial, sans-serif"; g.textAlign = "center"; g.fillText("Start Workout", w / 2, 855);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

export function webglAvailable() {
  try {
    const c = document.createElement("canvas");
    return !!(window.WebGL2RenderingContext && c.getContext("webgl2")) || !!(window.WebGLRenderingContext && c.getContext("webgl"));
  } catch { return false; }
}

import { brands } from "@/lib-data/brands";

// Texture with the official brand logo (drawn from its SVG path, brand color) and the name below.
export function badgeTexture(name: string, size = 256, showName = true) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  g.clearRect(0, 0, size, size);
  const b = brands[name];
  const logo = size * (showName ? 0.4 : 0.55);
  if (b) {
    g.save();
    g.translate((size - logo) / 2, showName ? size * 0.2 : (size - logo) / 2);
    g.scale(logo / 24, logo / 24);
    g.fillStyle = b.color;
    g.fill(new Path2D(b.path));
    g.restore();
  }
  if (showName || !b) {
    g.fillStyle = "#2a2e35";
    g.textAlign = "center";
    g.textBaseline = "middle";
    let fs = size * 0.14;
    const f = (n: number) => `700 ${n}px -apple-system, Helvetica, Arial, sans-serif`;
    g.font = f(fs);
    while (g.measureText(name).width > size * 0.82 && fs > 10) { fs -= 2; g.font = f(fs); }
    g.fillText(name, size / 2, b ? size * 0.76 : size / 2);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
