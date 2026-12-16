// Centre line of the track. Other track layers are offsets of this path.
const ROAD = "M 150 740 C 300 610, 380 560, 500 440 S 740 240, 900 150";

export default function RaceScene() {
  return (
    <svg className="scene" viewBox="0 0 1000 800" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a8fe0" />
          <stop offset="1" stopColor="#bfe9ff" />
        </linearGradient>
        <linearGradient id="carRed" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff4a3d" />
          <stop offset="0.5" stopColor="#e10600" />
          <stop offset="1" stopColor="#8f0300" />
        </linearGradient>
        <pattern id="chk" width="12" height="12" patternUnits="userSpaceOnUse">
          <rect width="12" height="12" fill="#ffffff" />
          <rect width="6" height="6" fill="#121a24" />
          <rect x="6" y="6" width="6" height="6" fill="#121a24" />
        </pattern>
      </defs>

      <rect width="1000" height="800" fill="url(#sky)" />

      {/* Clouds behind the track */}
      <g className="cloud" fill="#ffffff" opacity="0.92">
        <ellipse cx="180" cy="170" rx="130" ry="38" />
        <ellipse cx="260" cy="140" rx="80" ry="36" />
        <ellipse cx="760" cy="90" rx="120" ry="32" />
        <ellipse cx="860" cy="520" rx="150" ry="44" />
        <ellipse cx="620" cy="690" rx="130" ry="40" />
      </g>

      {/* Track underside for depth */}
      <path d={ROAD} fill="none" stroke="#1d4f8c" strokeWidth="190" strokeLinecap="round" transform="translate(16 30)" />

      {/* Red and white kerbs */}
      <path d={ROAD} fill="none" stroke="#ffffff" strokeWidth="182" strokeLinecap="butt" />
      <path d={ROAD} fill="none" stroke="#e10600" strokeWidth="182" strokeDasharray="34 34" strokeLinecap="butt" />

      {/* Asphalt */}
      <path d={ROAD} fill="none" stroke="#3a3e46" strokeWidth="144" strokeLinecap="butt" />

      {/* White edge lines */}
      <path d={ROAD} fill="none" stroke="#f2f5f8" strokeWidth="4" transform="translate(50 50)" opacity="0.9" />
      <path d={ROAD} fill="none" stroke="#f2f5f8" strokeWidth="4" transform="translate(-50 -50)" opacity="0.9" />

      {/* Yellow dashed centre line */}
      <path d={ROAD} fill="none" stroke="#ffd400" strokeWidth="6" strokeDasharray="44 30" />

      {/* Guard rail on the outer edge */}
      <path d={ROAD} fill="none" stroke="#2f6fbd" strokeWidth="14" strokeLinecap="round" transform="translate(-84 -84)" />
      <path d={ROAD} fill="none" stroke="#bcdcff" strokeWidth="3" strokeLinecap="round" transform="translate(-84 -91)" />

      {/* Direction signs on the guard rail */}
      <ChevronSign x={380} y={300} scale={0.9} />
      <ChevronSign x={640} y={150} scale={0.7} />

      {/* Checkered finish arch across the road */}
      <g transform="translate(910 150) rotate(50)">
        <rect x="-82" y="-32" width="164" height="30" fill="url(#chk)" stroke="#121a24" strokeWidth="3" />
        <rect x="-90" y="-2" width="9" height="74" fill="#121a24" />
        <rect x="81" y="-2" width="9" height="74" fill="#121a24" />
      </g>

      {/* Speed lines behind the car */}
      <g stroke="#ffffff" strokeWidth="5" strokeLinecap="round" opacity="0.75">
        <line x1="380" y1="430" x2="300" y2="455" />
        <line x1="400" y1="470" x2="320" y2="495" />
        <line x1="360" y1="395" x2="290" y2="410" />
      </g>

      {/* Red race car, rotated to follow the road */}
      <g transform="translate(600 370) rotate(-36)">
        <ellipse cx="0" cy="10" rx="130" ry="48" fill="#0b1f3a" opacity="0.25" />
        <g className="bob">
          {/* rear wing */}
          <rect x="-124" y="-46" width="20" height="92" rx="4" fill="#1b1b1b" />
          {/* wheels */}
          <rect x="-82" y="-66" width="50" height="28" rx="8" fill="#111" />
          <rect x="-82" y="38" width="50" height="28" rx="8" fill="#111" />
          <rect x="48" y="-62" width="40" height="26" rx="7" fill="#111" />
          <rect x="48" y="36" width="40" height="26" rx="7" fill="#111" />
          {/* front wing */}
          <rect x="98" y="-48" width="18" height="96" rx="4" fill="#1b1b1b" />
          {/* body */}
          <path
            d="M -104 -16 Q -60 -30 -30 -26 L 60 -26 Q 96 -20 128 0 Q 96 20 60 26 L -30 26 Q -60 30 -104 16 Z"
            fill="url(#carRed)"
            stroke="#6e0200"
            strokeWidth="1.5"
          />
          {/* white nose stripe */}
          <rect x="-100" y="-3" width="200" height="6" fill="#ffffff" opacity="0.85" />
          {/* cockpit and halo */}
          <ellipse cx="0" cy="0" rx="30" ry="13" fill="#0b1f3a" />
          <path d="M -8 -10 Q 6 -22 20 -10" stroke="#cfd8e3" strokeWidth="3" fill="none" />
          <circle cx="-40" cy="0" r="8" fill="#ffffff" />
          {/* gloss highlight */}
          <path d="M -90 -12 Q -40 -22 10 -22 L 10 -18 Q -40 -18 -90 -8 Z" fill="#ffffff" opacity="0.35" />
        </g>
      </g>

      {/* Cones at the bottom of the track */}
      <g>
        <polygon points="230,700 244,668 258,700" fill="#ff7a00" stroke="#121a24" strokeWidth="2" />
        <polygon points="262,712 276,680 290,712" fill="#ff7a00" stroke="#121a24" strokeWidth="2" />
      </g>

      {/* Foreground cloud */}
      <g className="cloud" fill="#ffffff" opacity="0.6">
        <ellipse cx="60" cy="700" rx="150" ry="46" />
      </g>
    </svg>
  );
}

function ChevronSign({ x, y, scale }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x="0" y="0" width="70" height="46" rx="4" fill="#ffd400" stroke="#121a24" strokeWidth="3" />
      <polygon points="50,6 36,23 50,40 56,40 42,23 56,6" fill="#121a24" />
      <polygon points="30,6 16,23 30,40 36,40 22,23 36,6" fill="#121a24" />
    </g>
  );
}