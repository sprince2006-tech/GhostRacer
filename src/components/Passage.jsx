import { useLayoutEffect, useRef } from "react";

const MIN_PX = 12;
const MAX_PX = 36;

export default function Passage({ text, typed }) {
  const box = useRef(null);

  // Find the largest font size where every word still fits inside the box
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;

    const fits = () =>
      el.scrollHeight <= el.clientHeight + 1 && el.scrollWidth <= el.clientWidth + 1;

    const fit = () => {
      let lo = MIN_PX;
      let hi = MAX_PX;
      let best = MIN_PX;
      while (lo <= hi) {
        const mid = Math.floor((lo + hi) / 2);
        el.style.fontSize = `${mid}px`;
        if (fits()) {
          best = mid;
          lo = mid + 1;
        } else {
          hi = mid - 1;
        }
      }
      el.style.fontSize = `${best}px`;
    };

    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [text]);

  const cls = (i) => (i < typed ? "done" : i === typed ? "current" : "");

  return (
    <div className="passage" ref={box}>
      {[...text].map((ch, i) => (
        <span key={i} className={cls(i)}>{ch}</span>
      ))}
    </div>
  );
}