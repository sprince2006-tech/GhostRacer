import { useState } from "react";

export default function NameGate({ onConfirm }) {
  const [draft, setDraft] = useState("");
  const [warn, setWarn] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    const value = draft.trim();
    if (value.length < 2) return setWarn(true);
    onConfirm(value);
  };

  return (
    <section className="panel">
      <h2>Enter your name</h2>
      <p>Other racers will see this name.</p>
      <form className="name-form" onSubmit={submit}>
        <input
          className="field"
          autoFocus
          maxLength={12}
          placeholder="Your name"
          aria-label="Your name"
          value={draft}
          onChange={(e) => {
            setDraft(e.target.value);
            setWarn(false);
          }}
        />
        <button type="submit" className="btn primary wide">OK</button>
      </form>
      {warn && <p className="warn" role="alert">Please enter your name</p>}
    </section>
  );
}