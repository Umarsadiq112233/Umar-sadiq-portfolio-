const wave = (d: string, fill: string, cls: string, top: string, h: number, op: number) => (
  <div className="absolute left-0 w-[200%]" style={{ top, height: h, opacity: op }}>
    <svg className={`${cls} h-full w-full will-change-transform`} viewBox="0 0 2880 300" preserveAspectRatio="none" aria-hidden>
      <defs>
        <linearGradient id={`g-${cls}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="1" stopColor={fill} stopOpacity="0.15" />
        </linearGradient>
      </defs>
      <path d={d} fill={`url(#g-${cls})`} stroke="#fff" strokeOpacity="0.9" strokeWidth="2" />
    </svg>
  </div>
);

// Two identical halves so a -50% translate loops seamlessly.
const p1 = "M0 150 C 240 60 480 240 720 150 S 1200 60 1440 150 C 1680 60 1920 240 2160 150 S 2640 60 2880 150 V300 H0Z";
const p2 = "M0 120 C 180 210 540 30 720 120 S 1260 210 1440 120 C 1620 210 1980 30 2160 120 S 2700 210 2880 120 V300 H0Z";
const p3 = "M0 170 C 300 90 420 250 720 170 S 1140 90 1440 170 C 1740 90 1860 250 2160 170 S 2580 90 2880 170 V300 H0Z";

export default function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      <div className="drift absolute -left-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.8)_0%,rgba(255,255,255,0.35)_45%,transparent_70%)]" />
      <div className="drift absolute -right-32 top-1/3 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(203,213,225,0.5)_0%,rgba(203,213,225,0.2)_45%,transparent_70%)] [animation-delay:-8s]" />
      <div className="drift absolute bottom-0 left-1/4 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.7)_0%,rgba(255,255,255,0.3)_45%,transparent_70%)] [animation-delay:-14s]" />
      {wave(p1, "#b9c0cb", "wave-a", "52%", 360, 0.55)}
      {wave(p2, "#aab2be", "wave-b", "64%", 320, 0.5)}
      {wave(p3, "#c8ced8", "wave-c", "76%", 300, 0.55)}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.6),transparent_60%)]" />
    </div>
  );
}
