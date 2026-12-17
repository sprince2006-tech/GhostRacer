import { memo, useLayoutEffect, useRef } from "react";

const MIN_PX = 12;
const MAX_PX = 36;

function Passage({ text, typed }) {
  const box = useRef(null);

  // Find the largest font size where the whole passage fits the box.
  // Runs only when the text changes, not on every keystroke.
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

  // Three text nodes instead of one span per letter
  const done = text.slice(0, typed);
  const current = text.charAt(typed);
  const rest = text.slice(typed + 1);

  return (
    <div className="passage" ref={box}>
      <span className="done">{done}</span>
      <span className="current">{current}</span>
      <span>{rest}</span>
    </div>
  );
}

export default memo(Passage);