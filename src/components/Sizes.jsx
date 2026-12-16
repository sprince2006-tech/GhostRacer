import { SIZES } from "../lib/sizes.js";

export default function Sizes({ value, onChange }) {
  return (
    <div className="segmented" role="group" aria-label="Race length">
      {Object.entries(SIZES).map(([key, s]) => (
        <button key={key} className={value === key ? "on" : ""} onClick={() => onChange(key)}>
          {s.label}
        </button>
      ))}
    </div>
  );
}