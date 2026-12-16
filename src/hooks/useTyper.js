import { useEffect, useState } from "react";

/**
 * Handles typing a passage. Wrong keys are counted but don't advance.
 * `onProgress` is called after each input, so online races can sync it.
 */
export function useTyper(text, onProgress) {
  const [typed, setTyped] = useState(0);
  const [errors, setErrors] = useState(0);
  const [startAt, setStartAt] = useState(null);
  const [endAt, setEndAt] = useState(null);
  const [now, setNow] = useState(0);

  useEffect(() => {
    if (!startAt || endAt) return;
    const id = setInterval(() => setNow(Date.now()), 100);
    return () => clearInterval(id);
  }, [startAt, endAt]);

  const elapsedMs = startAt ? (endAt ?? now) - startAt : 0;
  const minutes = elapsedMs / 60000;
  const total = typed + errors;

  function handle(raw) {
    if (endAt || !text) return;
    const value = raw.toLowerCase();
    const t = Date.now();
    let p = typed;
    let e = errors;
    for (const ch of value) {
      if (p >= text.length) break;
      if (ch === text[p]) p++;
      else e++;
    }
    if (!startAt && value) {
      setStartAt(t);
      setNow(t);
    }
    setTyped(p);
    setErrors(e);
    const done = p >= text.length;
    if (done) {
      setEndAt(t);
      setNow(t);
    }
    onProgress?.({ typed: p, errors: e, done, elapsedMs: t - (startAt ?? t) });
  }

  function stop() {
    if (startAt && !endAt) {
      const t = Date.now();
      setEndAt(t);
      setNow(t);
    }
  }

  return {
    typed,
    errors,
    startAt,
    elapsedMs,
    done: !!text && typed >= text.length,
    accuracy: total ? Math.round((typed / total) * 100) : 100,
    wpm: elapsedMs > 1000 ? Math.round(typed / 5 / minutes) : 0,
    next: text[typed] ?? "",
    handle,
    stop,
  };
}