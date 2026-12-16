import { useRef } from "react";

export default function TypeInput({ onType, children }) {
  const ref = useRef(null);
  return (
    <div className="type-area" onClick={() => ref.current?.focus()}>
      {children}
      <input
        ref={ref}
        className="hidden-input"
        autoFocus
        value=""
        onChange={(e) => onType(e.target.value)}
        onPaste={(e) => e.preventDefault()}
        autoComplete="off"
        autoCapitalize="off"
        autoCorrect="off"
        spellCheck={false}
        aria-label="Type the passage here"
      />
    </div>
  );
}