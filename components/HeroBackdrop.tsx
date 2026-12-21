// Silver glass folds behind the hero, drawn on a 1672x941 artboard, plus the big glass circle.
// Static SVG layers; each whole layer drifts with a CSS transform, so the blurs are not redrawn per frame.
const ribbons = [
  // [shape, its bright edge]
  ["M-60 640 C 180 700 300 870 640 850 C 900 835 1000 720 1240 700 L 1240 990 L -60 990 Z", "M-60 640 C 180 700 300 870 640 850 C 900 835 1000 720 1240 700"],
  ["M-60 770 C 160 790 330 990 700 930 L 700 990 L -60 990 Z", "M-60 770 C 160 790 330 990 700 930"],
  ["M480 990 C 640 780 880 720 1120 690 C 1380 655 1520 600 1740 500 L 1740 660 C 1500 740 1250 800 900 990 Z", "M480 990 C 640 780 880 720 1120 690 C 1380 655 1520 600 1740 500"],
  ["M1380 990 C 1470 880 1560 830 1740 780 L 1740 990 Z", "M1380 990 C 1470 880 1560 830 1740 780"],
  ["M1420 -40 C 1430 150 1580 230 1740 300 L 1740 -40 Z", "M1420 -40 C 1430 150 1580 230 1740 300"],
  ["M-60 430 C 0 250 150 160 330 -60 L -60 -60 Z", "M-60 430 C 0 250 150 160 330 -60"],
];

export default function HeroBackdrop() {
  return (
    <div className="hero-bg" aria-hidden>
      <svg width="0" height="0" style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="ribbon" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.85" />
            <stop offset="0.25" stopColor="#e3e7ee" stopOpacity="0.55" />
            <stop offset="0.75" stopColor="#aeb7c8" stopOpacity="0.45" />
            <stop offset="1" stopColor="#d9dde6" stopOpacity="0.4" />
          </linearGradient>
          <filter id="soft" x="-20%" y="-50%" width="140%" height="200%">
            <feGaussianBlur stdDeviation="11" />
          </filter>
        </defs>
      </svg>
      {[0, 1, 2].map((g) => (
        <svg key={g} className={`hero-wave hero-wave-${g}`} viewBox="0 0 1672 941" preserveAspectRatio="xMidYMid slice">
          {ribbons.filter((_, i) => i % 3 === g).map(([shape, edge]) => (
            <g key={edge}>
              <path d={edge} transform="translate(0 -22)" fill="none" stroke="#7f8ba5" strokeWidth="26" opacity="0.3" filter="url(#soft)" />
              <path d={shape} fill="url(#ribbon)" />
              <path d={edge} fill="none" stroke="#fff" strokeWidth="26" opacity="0.9" filter="url(#soft)" />
              <path d={edge} fill="none" stroke="#fff" strokeWidth="2.5" />
            </g>
          ))}
        </svg>
      ))}
      <i className="hero-orb hero-orb-page" />
    </div>
  );
}
