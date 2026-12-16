import { fingerFor, FINGERS } from "../lib/colors.js";

const ROWS = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];

export default function Keyboard({ next }) {
  const finger = next && next !== " " ? fingerFor(next) : null;
  const hint = next === " " ? "Space: use your thumb" : finger ? `${next.toUpperCase()}: ${finger.name} finger` : "";

  return (
    <>
      <div className="keyboard" aria-hidden="true">
        {ROWS.map((row) => (
          <div className="krow" key={row}>
            {[...row].map((k) => (
              <span
                key={k}
                className={`key${next === k ? " next" : ""}`}
                style={{ "--c": fingerFor(k)?.color ?? "#999" }}
              >
                {k}
              </span>
            ))}
          </div>
        ))}
        <div className="krow">
          <span className={`key space${next === " " ? " next" : ""}`} style={{ "--c": "#999" }}>
            space
          </span>
        </div>
      </div>
      <p className="finger-hint" aria-live="polite">{hint}</p>
    </>
  );
}