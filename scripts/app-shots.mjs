// Builds app-screen mockups for each project. Colors, screen types and labels come from the
// real source of each app (theme colors, screen names, UI strings). Run: node scripts/app-shots.mjs
import sharp from "sharp";

const F = "-apple-system, Helvetica, Arial, sans-serif";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const T = (s, x, y, size = 14, w = 600, fill = "#111", anchor = "start", extra = "") =>
  `<text x="${x}" y="${y}" font-family="${F}" font-size="${size}" font-weight="${w}" fill="${fill}" text-anchor="${anchor}" ${extra}>${esc(s)}</text>`;
const R = (x, y, w, h, r, fill, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`;
const C = (x, y, r, fill, extra = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
const smooth = (pts) => pts.map((p, i) => (i ? `S ${(pts[i - 1][0] + p[0]) / 2} ${p[1]}, ${p[0]} ${p[1]}` : `M ${p[0]} ${p[1]}`)).join(" ");
const line = (pts, stroke, w = 3) => `<path d="${smooth(pts)}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round"/>`;
const area = (pts, y0, fill) => `<path d="${smooth(pts)} L ${pts.at(-1)[0]} ${y0} L ${pts[0][0]} ${y0} Z" fill="${fill}"/>`;
const status = (c = "#fff") => T("9:41", 22, 26, 13, 700, c) + R(236, 14, 22, 11, 3, "none", `stroke="${c}" stroke-opacity=".8"`) + R(238, 16, 14, 7, 1.5, c);
const nav = (items, y, bg, active, idle, accent) =>
  R(0, y, 280, 64, 0, bg) + items.map((n, i) => { const x = 28 + i * (224 / (items.length - 1)); return C(x, y + 22, 9, i === 0 ? active : idle, i === 0 ? "" : `fill-opacity=".5"`) + T(n, x, y + 48, 9.5, 600, i === 0 ? active : idle, "middle"); }).join("");
const avatar = (x, y, r, fill, ch, tc = "#fff") => C(x, y, r, fill) + T(ch, x, y + r * 0.35, r * 0.95, 700, tc, "middle");
const pill = (x, y, w, h, fill, label, tc, size = 12) => R(x, y, w, h, h / 2, fill) + T(label, x + w / 2, y + h / 2 + size * 0.35, size, 700, tc, "middle");

/* ------------------------------------------------ screens (280 x 590) */
const S = {
  // Bull Fitness (Iron Bull) — iOS dark #1A1A1A / #1C1C1E, accent #32ADE6
  bull: () => {
    const tiles = [["Workouts", "Video Training"], ["Nutrition", "Meal Plans"], ["Activity", "Your Progress"], ["Goals", "Set & Achieve"]];
    return R(0, 0, 280, 590, 0, "#1A1A1A") + status() + T("Iron Bull", 20, 70, 26, 800, "#fff") + T("Fitness", 20, 96, 15, 500, "#8E8E93") +
      R(20, 112, 240, 84, 20, "#32ADE6") + T("Today's Workout", 36, 142, 12, 600, "#fff", "start", 'fill-opacity=".85"') + T("Video Training", 36, 168, 20, 800, "#fff") + pill(176, 140, 70, 34, "#fff", "Start", "#1A1A1A") +
      tiles.map((t, i) => { const x = 20 + (i % 2) * 124, y = 212 + Math.floor(i / 2) * 96; return R(x, y, 116, 86, 18, "#1C1C1E") + C(x + 24, y + 26, 14, i % 2 ? "#32ADE6" : "#2A2A2D") + T(t[0], x + 14, y + 62, 13, 700, "#fff") + T(t[1], x + 14, y + 78, 10, 500, "#8E8E93"); }).join("") +
      R(20, 408, 240, 70, 18, "#1C1C1E") + T("Water", 36, 436, 13, 700, "#fff") + R(36, 450, 208, 8, 4, "#2C2C2E") + R(36, 450, 130, 8, 4, "#32ADE6") + nav(["Home", "Workouts", "Food", "Profile"], 526, "#141414", "#32ADE6", "#8E8E93");
  },
  // FitNova — dark slate #111827/#0F172A, green #10B981, orange #FF6A00
  fitnova: () =>
    R(0, 0, 280, 590, 0, "#0F172A") + status() + T("Challenges", 20, 70, 24, 800, "#fff") + T("Breathe · Move · Eat well", 20, 92, 12, 500, "#94A3B8") +
    C(140, 200, 78, "none", `stroke="#1E293B" stroke-width="14"`) + C(140, 200, 78, "none", `stroke="#10B981" stroke-width="14" stroke-linecap="round" stroke-dasharray="330 490" transform="rotate(-90 140 200)"`) + C(140, 200, 52, "#10B981", `fill-opacity=".12"`) + T("Breathing", 140, 196, 15, 800, "#fff", "middle") + T("Meditation", 140, 214, 11, 500, "#94A3B8", "middle") +
    R(20, 306, 240, 52, 16, "#1E293B") + C(46, 332, 14, "#FF6A00") + T("Exercise Play", 70, 328, 13, 700, "#fff") + T("Full body session", 70, 345, 10.5, 500, "#94A3B8") + R(222, 322, 24, 20, 10, "#10B981") +
    R(20, 368, 240, 52, 16, "#1E293B") + C(46, 394, 14, "#6366F1") + T("Recipes", 70, 390, 13, 700, "#fff") + T("Healthy meals", 70, 407, 10.5, 500, "#94A3B8") +
    T("Leaderboard", 20, 452, 14, 800, "#fff") + [0, 1, 2].map((i) => avatar(36, 480 + i * 0, 0, "#000", "") ).join("") +
    [["A", "#FF6A00"], ["M", "#10B981"], ["S", "#6366F1"]].map((a, i) => avatar(40 + i * 40, 484, 16, a[1], a[0])).join("") + pill(166, 470, 94, 30, "#FF6A00", "Upgrade", "#fff") + nav(["Home", "Move", "Recipes", "Chat"], 526, "#0B1222", "#10B981", "#64748B"),
  // Azana Sculpt — light blush #FBF7F4, rose #D4847A / #C58F8F, green #2EB87D
  azana: () =>
    R(0, 0, 280, 590, 0, "#FBF7F4") + status("#3A2A2A") + T("Coach Dashboard", 20, 70, 22, 800, "#3A2A2A") + T("Clients", 20, 92, 12, 500, "#A08080") +
    R(20, 108, 240, 90, 22, "#D4847A") + T("Transformations", 38, 140, 12, 600, "#fff", "start", 'fill-opacity=".85"') + T("Before / After", 38, 166, 20, 800, "#fff") + R(176, 124, 38, 54, 12, "#fff", `fill-opacity=".35"`) + R(220, 124, 28, 54, 12, "#fff", `fill-opacity=".6"`) +
    ["Client progress", "Meals", "Schedule"].map((t, i) => pill(20 + i * 82 - (i ? 6 : 0), 214, i === 0 ? 92 : 74, 30, i === 0 ? "#C58F8F" : "#F2E1E1", t, i === 0 ? "#fff" : "#8A5A5A", 10.5)).join("") +
    ["A", "S", "M", "R"].map((a, i) => { const y = 262 + i * 62; return R(20, y, 240, 54, 16, "#fff", `stroke="#F2E1E1"`) + avatar(46, y + 27, 17, ["#D4847A", "#C58F8F", "#C88282", "#D4615A"][i], a) + R(74, y + 15, 90 - i * 8, 10, 5, "#3A2A2A", `fill-opacity=".8"`) + R(74, y + 32, 60, 8, 4, "#C58F8F", `fill-opacity=".5"`) + pill(206, y + 16, 44, 22, "#2EB87D", "Active", "#fff", 9.5); }).join("") + nav(["Home", "Clients", "Chat", "Library"], 526, "#fff", "#D4847A", "#B59A9A"),
  // JC / FitJessie — teal #1DB9A3, indigo #283593, orange #FF7043 on #F7F8FB
  jc: () =>
    R(0, 0, 280, 590, 0, "#F7F8FB") + status("#1E1E1E") + T("FitJessie", 20, 70, 26, 800, "#1E1E1E") + T("Workouts · Nutrition · Sleep", 20, 92, 12, 500, "#7A8090") +
    R(20, 108, 240, 130, 24, "#1DB9A3") + R(150, 108, 110, 130, 24, "#159B87") + T("Beginner", 38, 146, 12, 600, "#fff", "start", 'fill-opacity=".85"') + T("Full Body Flow", 38, 174, 20, 800, "#fff") + pill(38, 192, 84, 30, "#fff", "Play", "#159B87") + C(212, 170, 30, "#fff", `fill-opacity=".25"`) +
    ["Beginner", "Intermediate", "Advanced"].map((t, i) => R(20 + i * 82, 256, 76, 90, 18, "#fff", `stroke="#E7E9F1"`) + C(58 + i * 82, 284, 14, [ "#1DB9A3", "#283593", "#FF7043"][i]) + T(t, 58 + i * 82, 326, 10.5, 700, "#1E1E1E", "middle")).join("") +
    R(20, 362, 240, 66, 20, "#283593") + T("Sleep & Meditation", 38, 392, 14, 800, "#fff") + T("Wind down with guided audio", 38, 412, 10.5, 500, "#fff", "start", 'fill-opacity=".7"') + C(232, 396, 14, "#FF7043") +
    R(20, 440, 240, 60, 18, "#fff", `stroke="#E7E9F1"`) + T("Achievements", 38, 475, 13, 700, "#1E1E1E") + [0, 1, 2].map((i) => C(176 + i * 28, 470, 11, ["#1DB9A3", "#FF7043", "#283593"][i])).join("") + nav(["Home", "Videos", "Food", "Profile"], 526, "#fff", "#1DB9A3", "#9AA0B4"),
  // United Union Bank — blues #3491E3 / #1B558C / #003366, green #22C55E
  uub: () =>
    R(0, 0, 280, 590, 0, "#F4F8FD") + R(0, 0, 280, 250, 0, "#1B558C") + R(0, 0, 280, 250, 0, "#3491E3", `fill-opacity=".35"`) + status() + T("Good morning", 20, 62, 12, 500, "#fff", "start", 'fill-opacity=".8"') + T("United Union Bank", 20, 86, 19, 800, "#fff") +
    R(20, 108, 240, 112, 24, "#0D2554") + T("Total balance", 38, 138, 12, 600, "#fff", "start", 'fill-opacity=".7"') + T("•••• ••••", 38, 176, 28, 800, "#fff") + pill(38, 190, 92, 22, "#22C55E", "Impact score", "#fff", 10) + C(224, 144, 22, "#3491E3", `fill-opacity=".5"`) +
    ["Send", "Request", "Donate", "Exchange", "Invest"].map((t, i) => { const x = 20 + i * 48; return R(x, 262, 42, 42, 14, "#fff", `stroke="#DCE8F7"`) + C(x + 21, 283, 8, i === 2 ? "#22C55E" : "#3491E3") + T(t, x + 21, 322, 8.5, 600, "#1B558C", "middle"); }).join("") +
    R(20, 340, 240, 56, 18, "#E6F7EC") + T("Impact tracking", 36, 364, 12.5, 800, "#15803D") + T("Trees · CO2 · Meals", 36, 382, 10.5, 500, "#16A34A") +
    T("Recent", 20, 428, 14, 800, "#003366") + [0, 1, 2].map((i) => C(36, 458 + i * 18 * 0 + i * 20, 0, "#000")).join("") + [0, 1, 2].map((i) => { const y = 440 + i * 26; return avatar(34, y + 8, 10, ["#3491E3", "#22C55E", "#1B558C"][i], "") + R(52, y + 2, 100 - i * 12, 9, 4, "#003366", `fill-opacity=".8"`) + R(212, y + 2, 46, 9, 4, i === 1 ? "#22C55E" : "#E54D4D"); }).join("") + nav(["Home", "Cards", "Impact", "More"], 526, "#fff", "#3491E3", "#9AA9BE"),
  // Bestio (best_u) — near-black #151515, amber #F59E0B, green #16D86E
  bestio: () =>
    R(0, 0, 280, 590, 0, "#151515") + status() + T("Dashboard", 20, 70, 24, 800, "#fff") + T("Lose Weight · Gain Strength · Combo", 20, 92, 11, 500, "#9A9A9A") +
    ["Week", "Streak", "Weight"].map((t, i) => R(20 + i * 82, 108, 76, 76, 18, "#1E1E1E") + T(t, 58 + i * 82, 134, 11, 600, "#9A9A9A", "middle") + R(38 + i * 82, 148, 40, 12, 6, ["#F59E0B", "#16D86E", "#EF4444"][i])).join("") +
    R(20, 200, 240, 150, 22, "#1E1E1E") + T("Progress", 36, 228, 14, 800, "#fff") + [40, 70, 55, 95, 80, 110, 90].map((h, i) => R(40 + i * 31, 330 - h, 18, h, 6, i === 5 ? "#F59E0B" : "#2E2E2E")).join("") +
    R(20, 366, 240, 70, 20, "#F59E0B") + T("Workout plan", 38, 396, 12, 700, "#151515", "start", 'fill-opacity=".7"') + T("Start session", 38, 422, 18, 800, "#151515") + C(228, 402, 16, "#151515") + T("▶", 228, 408, 14, 700, "#F59E0B", "middle") +
    R(20, 448, 240, 62, 18, "#1E1E1E") + T("Nutrition", 36, 476, 13, 700, "#fff") + R(36, 488, 208, 8, 4, "#2E2E2E") + R(36, 488, 120, 8, 4, "#16D86E") + nav(["Home", "Plan", "Food", "Me"], 526, "#131313", "#F59E0B", "#7A7A7A"),
  // Spoken Odyssey — indigo #4A3AFF / #5E4EE8 / #6366F1, green #10B981
  odyssey: () =>
    R(0, 0, 280, 590, 0, "#F5F5FF") + R(0, 0, 280, 210, 0, "#4A3AFF") + status() + T("Discover", 20, 70, 26, 800, "#fff") +
    R(20, 90, 240, 42, 21, "#fff") + C(42, 111, 8, "none", `stroke="#6B7280" stroke-width="2"`) + T("Search stories & voices", 60, 116, 12.5, 500, "#9CA3AF") +
    ["For you", "Family", "Recent"].map((t, i) => pill(20 + i * 74, 148, 66, 28, i === 0 ? "#fff" : "#fff", t, i === 0 ? "#4A3AFF" : "#6366F1", 11.5).replace(/fill="#fff"/, i === 0 ? 'fill="#fff"' : 'fill="#fff" fill-opacity=".25"')).join("") +
    [0, 1].map((i) => R(20 + i * 124, 196, 116, 140, 20, "#fff", `stroke="#E5E7EB"`) + R(30 + i * 124, 206, 96, 66, 14, ["#5E4EE8", "#6366F1"][i]) + C(78 + i * 124, 239, 14, "#fff", `fill-opacity=".9"`) + R(30 + i * 124, 284, 78, 9, 4, "#1F2937") + R(30 + i * 124, 302, 52, 8, 4, "#9CA3AF")).join("") +
    R(20, 352, 240, 72, 22, "#fff", `stroke="#E5E7EB"`) + C(56, 388, 22, "#4A3AFF") + R(50, 376, 12, 24, 6, "#fff") + T("Record Studio", 90, 384, 14, 800, "#1F2937") + T("Tap to record your voice", 90, 402, 10.5, 500, "#6B7280") +
    R(20, 436, 240, 62, 20, "#10B981", `fill-opacity=".12"`) + T("Family Circle", 38, 463, 13, 800, "#047857") + [0, 1, 2].map((i) => avatar(190 + i * 22, 466, 12, ["#4A3AFF", "#10B981", "#6366F1"][i], ["A", "B", "C"][i])).join("") + nav(["Discover", "Search", "Record", "Insights"], 526, "#fff", "#4A3AFF", "#9CA3AF"),
  // Setflow (SYD FLOW) — cream #FBF7F2, pink #EE8AA4 / #FFD1DF, brown #4B2E16
  setflow: () =>
    R(0, 0, 280, 590, 0, "#FBF7F2") + status("#4B2E16") + T("SYD FLOW", 20, 68, 13, 800, "#EE8AA4", "start", 'letter-spacing="2"') + T("Good morning", 20, 98, 24, 800, "#4B2E16") +
    R(20, 116, 240, 150, 28, "#FFD1DF") + C(222, 150, 56, "#EE8AA4", `fill-opacity=".35"`) + T("Today", 38, 148, 12, 600, "#4B2E16", "start", 'fill-opacity=".7"') + T("Sunrise Flow Yoga", 38, 176, 19, 800, "#4B2E16") + T("Rising energy — build and explore", 38, 196, 10.5, 500, "#4B2E16", "start", 'fill-opacity=".7"') + pill(38, 214, 96, 32, "#4B2E16", "Continue", "#FBF7F2") +
    R(20, 282, 116, 100, 22, "#fff", `stroke="#F3E4DA"`) + C(46, 312, 14, "#EE8AA4") + T("Log period", 36, 350, 12.5, 800, "#4B2E16") + T("Tap to add", 36, 366, 10, 500, "#A68A78") +
    R(144, 282, 116, 100, 22, "#fff", `stroke="#F3E4DA"`) + T("Progress", 160, 312, 12.5, 800, "#4B2E16") + line([[160, 366], [186, 346], [210, 356], [244, 328]], "#EE8AA4", 3) + T("View trends", 160, 376, 9.5, 500, "#A68A78") +
    T("Cycle", 20, 414, 14, 800, "#4B2E16") + [0, 1, 2, 3, 4, 5, 6].map((i) => C(34 + i * 35, 444, 13, i === 3 ? "#EE8AA4" : "#FDE8E8", i === 3 ? "" : `stroke="#F8CBD5"`)).join("") + T("Workouts", 20, 494, 14, 800, "#4B2E16") + nav(["Home", "Workout", "Cycle", "Me"], 526, "#fff", "#EE8AA4", "#B79E8E"),
  // Fly Ready (FlyRedi) — yellow #FFC229, green #10B981, rose #E11D48
  flyready: () =>
    R(0, 0, 280, 590, 0, "#FFFBEF") + R(0, 0, 280, 150, 0, "#FFC229") + status("#1E293B") + T("Disruptions", 20, 70, 24, 800, "#1E293B") + T("Your flights are being watched", 20, 92, 11.5, 500, "#1E293B", "start", 'fill-opacity=".7"') +
    R(20, 112, 240, 150, 24, "#fff", `stroke="#F6E3A3"`) + pill(36, 126, 66, 22, "#E11D48", "Delayed", "#fff", 10) + T("LH594", 36, 176, 24, 800, "#1E293B") + T("Frankfurt → Islamabad", 36, 196, 11.5, 500, "#64748B") + line([[36, 232], [90, 214], [150, 226], [214, 208]], "#FFC229", 3) + C(36, 232, 5, "#FFC229") + C(214, 208, 5, "#1E293B") + pill(150, 128, 94, 24, "#FFC229", "View Disruption", "#1E293B", 9.5) +
    R(20, 278, 240, 64, 20, "#10B981", `fill-opacity=".12"`) + T("Claim status", 38, 304, 13, 800, "#047857") + R(38, 316, 204, 8, 4, "#D1FAE5") + R(38, 316, 140, 8, 4, "#10B981") +
    [["Complaint ready", "#FFC229"], ["AI assistant", "#3B82F6"], ["Expenses", "#F59E0B"]].map((t, i) => R(20, 356 + i * 56, 240, 48, 16, "#fff", `stroke="#F6E3A3"`) + C(46, 380 + i * 56, 13, t[1]) + T(t[0], 70, 385 + i * 56, 13, 700, "#1E293B")).join("") + nav(["Flights", "Claims", "Assistant", "Pro"], 526, "#fff", "#E5A600", "#9AA3B5"),
  // eHealth — navy #131B2E / #0F172A / #1E293B, pink-red #FF2D55, teal #00897B, sky #38BDF8
  ehealth: () =>
    R(0, 0, 280, 590, 0, "#0F172A") + status() + T("Health", 20, 70, 26, 800, "#fff") + T("Key Metrics", 20, 92, 12, 500, "#94A3B8") +
    R(20, 108, 114, 90, 20, "#1E293B") + T("Heart Rate", 34, 134, 11, 600, "#94A3B8") + T("64", 34, 168, 28, 800, "#fff") + T("bpm", 70, 168, 11, 600, "#FF2D55") + T("Steady", 34, 186, 10, 600, "#00897B") +
    R(146, 108, 114, 90, 20, "#1E293B") + T("Blood Oxygen", 160, 134, 11, 600, "#94A3B8") + T("Normal", 160, 168, 20, 800, "#fff") + C(236, 126, 6, "#38BDF8") +
    R(20, 210, 114, 70, 20, "#1E293B") + T("Sleep", 34, 236, 11, 600, "#94A3B8") + T("+35m", 34, 266, 20, 800, "#A855F7") + R(146, 210, 114, 70, 20, "#1E293B") + T("Steps", 160, 236, 11, 600, "#94A3B8") + T("84%", 160, 266, 20, 800, "#00897B") +
    R(20, 292, 240, 130, 22, "#131B2E", `stroke="#1E293B"`) + T("Heart Rate (7 Days)", 36, 320, 13, 800, "#fff") + area([[40, 392], [80, 372], [120, 384], [160, 352], [200, 366], [240, 340]], 410, "#FF2D55\" fill-opacity=\".15") + line([[40, 392], [80, 372], [120, 384], [160, 352], [200, 366], [240, 340]], "#FF2D55", 3) +
    R(20, 434, 240, 62, 18, "#1E293B") + T("Daily Targets", 36, 460, 13, 800, "#fff") + T("Resting Heart Rate < 68 bpm", 36, 480, 10.5, 500, "#94A3B8") + C(236, 466, 12, "#00897B") + nav(["Health", "Doctor", "Food", "Goals"], 526, "#0B1222", "#38BDF8", "#64748B"),
  // Saloon Babar (Kapper) — purple #7C3AED / #A855F7 / #C084FC on #130924 / #1B112E / #381B61
  saloon: () =>
    R(0, 0, 280, 590, 0, "#130924") + status() + T("Kapper", 20, 70, 26, 800, "#fff") + T("Find your salon", 20, 92, 12, 500, "#C084FC") +
    R(20, 108, 240, 40, 20, "#1B112E", `stroke="#381B61"`) + T("Search salon or style", 40, 133, 12, 500, "#8B7AA8") +
    [0, 1].map((i) => R(20 + i * 124, 164, 116, 130, 22, "#1B112E", `stroke="#381B61"`) + R(30 + i * 124, 174, 96, 62, 14, i ? "#A855F7" : "#7C3AED") + C(78 + i * 124, 205, 16, "#fff", `fill-opacity=".85"`) + T(i ? "Studio Noir" : "Royal Cuts", 30 + i * 124, 256, 12, 800, "#fff") + T("Open now", 30 + i * 124, 274, 10, 500, "#C084FC")).join("") +
    T("Book a slot", 20, 322, 14, 800, "#fff") + ["Mon", "Tue", "Wed", "Thu", "Fri"].map((d, i) => R(20 + i * 49, 336, 43, 54, 14, i === 2 ? "#7C3AED" : "#1B112E", i === 2 ? "" : `stroke="#381B61"`) + T(d, 41.5 + i * 49, 358, 10.5, 600, i === 2 ? "#fff" : "#8B7AA8", "middle") + C(41.5 + i * 49, 376, 4, i === 2 ? "#fff" : "#A855F7")).join("") +
    ["Cut", "Beard", "Color", "Style"].map((t, i) => pill(20 + i * 62, 406, 56, 28, i === 0 ? "#A855F7" : "#1B112E", t, i === 0 ? "#fff" : "#C084FC", 11)).join("") +
    pill(20, 452, 240, 46, "#7C3AED", "Confirm booking", "#fff", 14) + nav(["Home", "Bookings", "Chat", "Account"], 526, "#0A0612", "#C084FC", "#6B5B8A"),
  // Voice Map (VoiceNav AI) — blue #1A73E8, teal #0B7A6E, amber #FFE08A, red #D93025
  voicemap: () =>
    R(0, 0, 280, 590, 0, "#EAF1E6") + R(0, 0, 280, 590, 0, "#fff", `fill-opacity=".25"`) +
    [[0, 150, 280, 150], [0, 260, 280, 260], [90, 0, 90, 590], [190, 0, 190, 590]].map((l) => `<path d="M${l[0]} ${l[1]} L${l[2]} ${l[3]}" stroke="#fff" stroke-width="10"/>`).join("") + R(120, 330, 130, 90, 14, "#CFE5D0") + R(10, 60, 70, 70, 14, "#D6E9F8") +
    `<path d="M60 520 C 60 400, 190 420, 190 300 S 150 180, 220 120" fill="none" stroke="#1A73E8" stroke-width="7" stroke-linecap="round"/>` + C(60, 520, 9, "#0B7A6E", `stroke="#fff" stroke-width="3"`) + C(220, 120, 11, "#D93025", `stroke="#fff" stroke-width="3"`) + status("#1E293B") +
    R(16, 40, 248, 46, 23, "#fff", `filter="url(#sh)"`) + T("Search a place or type a command", 34, 68, 12, 500, "#6B7280") + C(238, 63, 13, "#1A73E8") + R(234, 55, 8, 14, 4, "#fff") +
    R(16, 400, 248, 110, 24, "#fff", `filter="url(#sh)"`) + T("Route preview", 34, 430, 12, 600, "#6B7280") + T("Fastest route", 34, 456, 19, 800, "#1E293B") + pill(34, 468, 96, 30, "#1A73E8", "Start", "#fff") + pill(138, 468, 92, 30, "#FFE08A", "Voice", "#5C4300") +
    R(0, 526, 280, 64, 0, "#fff") + ["Map", "Favorites", "History"].map((n, i) => C(46 + i * 94, 548, 9, i === 0 ? "#1A73E8" : "#9CA3AF") + T(n, 46 + i * 94, 574, 10, 600, i === 0 ? "#1A73E8" : "#9CA3AF", "middle")).join(""),
  // UUPX (GVA / UUB Network, UUBX token) — mint #A8F0DA, lavender #ECEAF8, pink #FF97CF, gold #C8952F, violet #9B8CFF
  uupx: () =>
    R(0, 0, 280, 590, 0, "#ECEAF8") + C(240, 70, 120, "#A8F0DA", `fill-opacity=".6"`) + C(30, 330, 110, "#FF97CF", `fill-opacity=".25"`) + status("#2B2650") + T("UUBX", 20, 72, 26, 800, "#2B2650") + T("GVA Network wallet", 20, 94, 12, 500, "#6B6790") +
    R(20, 112, 240, 120, 26, "#9B8CFF") + R(20, 112, 240, 120, 26, "#fff", `fill-opacity=".12"`) + T("UUBX token", 38, 142, 12, 600, "#fff", "start", 'fill-opacity=".8"') + T("R&D only", 38, 176, 24, 800, "#fff") + C(222, 150, 22, "#C8952F") + T("U", 222, 158, 20, 800, "#fff", "middle") + pill(38, 192, 78, 26, "#fff", "Receive", "#9B8CFF", 11) + pill(124, 192, 62, 26, "#fff", "Send", "#9B8CFF", 11).replace('fill="#fff"', 'fill="#fff" fill-opacity=".35"') +
    T("Groups", 20, 264, 14, 800, "#2B2650") + [0, 1, 2].map((i) => R(20 + i * 82, 276, 76, 86, 20, "#fff", `fill-opacity=".8"`) + avatar(58 + i * 82, 306, 15, ["#71E2BF", "#FF97CF", "#FFD27A"][i], ["G", "B", "M"][i], "#2B2650") + R(34 + i * 82, 334, 48, 8, 4, "#2B2650", `fill-opacity=".7"`)).join("") +
    T("Requests", 20, 392, 14, 800, "#2B2650") + [0, 1].map((i) => R(20, 404 + i * 58, 240, 50, 18, "#fff", `fill-opacity=".85"`) + avatar(46, 429 + i * 58, 15, ["#FF9C7A", "#A8F0DA"][i], ["A", "S"][i], "#2B2650") + R(72, 420 + i * 58, 100, 9, 4, "#2B2650", `fill-opacity=".75"`) + pill(196, 418 + i * 58, 54, 22, "#C8952F", "Open", "#fff", 10)).join("") + nav(["Home", "Search", "Groups", "Account"], 526, "#fff", "#9B8CFF", "#A9A5C9"),
};

/* ------------------------------------------------ phone + scene */
function phone(screen, x, y, s, rot = 0, op = 1, frame = "#1c1c1e") {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" opacity="${op}">
    ${R(-6, 14, 292, 606, 46, "#000", `fill-opacity=".28" filter="url(#blur)"`)}
    ${R(-9, -9, 298, 608, 46, frame)}${R(-6, -6, 292, 602, 43, "#0b0b0c")}
    <clipPath id="c${x}${y}${rot}"><rect width="280" height="590" rx="38"/></clipPath>
    <g clip-path="url(#c${x}${y}${rot})">${screen}</g>
    ${R(100, 8, 80, 22, 11, "#000")}
    <rect x="-9" y="-9" width="298" height="608" rx="46" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2"/>
  </g>`;
}

const W = 1200, H = 750;
const scenes = {
  // key: [screen, bg1, bg2, layout]
  "bull-fitness": ["bull", "#22262c", "#32ADE6", "a"],
  fitnova: ["fitnova", "#0F172A", "#10B981", "b"],
  "azana-sculpt": ["azana", "#F8E9E4", "#D4847A", "c"],
  jc: ["jc", "#E3F6F3", "#1DB9A3", "a"],
  "united-union-bank": ["uub", "#E8F1FB", "#3491E3", "b"],
  bestio: ["bestio", "#1E1E1E", "#F59E0B", "c"],
  "spoken-odyssey": ["odyssey", "#E9E7FF", "#5E4EE8", "a"],
  setflow: ["setflow", "#FFE6EE", "#EE8AA4", "b"],
  "fly-ready": ["flyready", "#FFF3CC", "#FFC229", "c"],
  ehealth: ["ehealth", "#131B2E", "#00897B", "a"],
  "saloon-babar": ["saloon", "#1B112E", "#7C3AED", "b"],
  "voice-map": ["voicemap", "#DCEBF9", "#1A73E8", "c"],
  uupx: ["uupx", "#E4E0FA", "#9B8CFF", "a"],
};
// Secondary screens (second phone) reuse the same app's other layout via a flipped crop of the same real screen
function scene(key) {
  const [name, b1, b2, layout] = scenes[key];
  const main = S[name]();
  const dark = ["#22262c", "#0F172A", "#1E1E1E", "#131B2E", "#1B112E"].includes(b1);
  const g = `<defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${b1}"/><stop offset="1" stop-color="${b2}"/></linearGradient>
    <radialGradient id="gl" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="#fff" stop-opacity="${dark ? 0.18 : 0.55}"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <filter id="blur"><feGaussianBlur stdDeviation="16"/></filter>
    <filter id="sh"><feDropShadow dx="0" dy="3" stdDeviation="5" flood-opacity=".18"/></filter>
  </defs>`;
  let body = "";
  if (layout === "a") body = phone(main, 640, 70, 1.0, 0) + phone(main, 280, 210, 0.82, -7, 0.55);
  if (layout === "b") body = phone(main, 330, 52, 1.04, 0) + phone(main, 760, 200, 0.82, 7, 0.55);
  if (layout === "c") body = phone(main, 460, 62, 1.02, 3) + phone(main, 120, 190, 0.8, -8, 0.5) + phone(main, 860, 190, 0.8, 8, 0.5);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${g}<rect width="${W}" height="${H}" fill="url(#bg)"/><rect width="${W}" height="${H}" fill="url(#gl)"/>${body}</svg>`;
}

for (const k of Object.keys(scenes)) {
  await sharp(Buffer.from(scene(k))).webp({ quality: 80 }).toFile(`public/projects/${k}.webp`);
  console.log("made", k);
}
