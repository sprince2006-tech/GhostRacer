const CAR_W = 64;
const GHOST_W = 34;

function Car() {
  return (
    <svg viewBox="0 0 64 30" aria-hidden="true">
      <rect x="10" y="0" width="12" height="7" rx="2" fill="#121a24" />
      <rect x="40" y="0" width="12" height="7" rx="2" fill="#121a24" />
      <rect x="10" y="23" width="12" height="7" rx="2" fill="#121a24" />
      <rect x="40" y="23" width="12" height="7" rx="2" fill="#121a24" />
      <path className="body" d="M3 9h40l16 6v4l-16 6H3z" />
      <rect x="20" y="11" width="16" height="8" rx="2" fill="#cfe8ff" stroke="#121a24" strokeWidth="1.2" />
    </svg>
  );
}

function Ghost() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <path
        d="M20 3C10 3 6 11 6 19v16l5-4 4 4 5-4 5 4 4-4 5 4V19C34 11 30 3 20 3z"
        fill="#ffffff"
        stroke="#121a24"
        strokeWidth="1.5"
      />
      <circle cx="14" cy="18" r="3" fill="#121a24" />
      <circle cx="26" cy="18" r="3" fill="#121a24" />
      <ellipse cx="20" cy="27" rx="3" ry="2.5" fill="#121a24" />
    </svg>
  );
}

/** lanes: [{ label, color, progress (0 to 1), ghost? }] */
export default function Track({ lanes }) {
  return (
    <div className="track" role="img" aria-label="Race track">
      {lanes.map((lane, i) => {
        const w = lane.ghost ? GHOST_W : CAR_W;
        const p = Math.min(1, Math.max(0, lane.progress));
        return (
          <div className="lane" key={i}>
            <span className="lane-label">{lane.label}</span>
            <div
              className={`car${lane.ghost ? " ghost" : ""}`}
              style={{
                "--c": lane.color,
                left: `calc(116px + ${p} * (100% - ${116 + w + 18}px))`,
              }}
            >
              {lane.ghost ? <Ghost /> : <Car />}
            </div>
            <span className="finish" aria-hidden="true" />
          </div>
        );
      })}
    </div>
  );
}