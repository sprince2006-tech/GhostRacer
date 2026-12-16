import { useState } from "react";
import { useNavigate } from "react-router-dom";

function FlagIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <pattern id="flagChk" width="6" height="6" patternUnits="userSpaceOnUse">
          <rect width="6" height="6" fill="#fff" />
          <rect width="3" height="3" fill="#121a24" />
          <rect x="3" y="3" width="3" height="3" fill="#121a24" />
        </pattern>
      </defs>
      <rect x="3" y="3" width="18" height="18" rx="2" fill="url(#flagChk)" stroke="#121a24" strokeWidth="1.5" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <circle cx="12" cy="8" r="4.5" />
      <path d="M3.5 21c0-4.7 3.8-8 8.5-8s8.5 3.3 8.5 8z" />
    </svg>
  );
}

export default function Home({ name, onName, hasName }) {
  const navigate = useNavigate();
  const [warn, setWarn] = useState(false);

  const start = (path) => {
    if (!hasName) return setWarn(true);
    navigate(path);
  };

  return (
    <section className="hero">
      <div className="hero-copy">
        <h1 className="logo-title">
          <span className="t1">GHOST</span>
          <span className="t2">RACER</span>
        </h1>
        <p className="tagline">Type Fast... Race Ahead!</p>

        <label className="name-label" htmlFor="player-name">YOUR NAME</label>
        <div className="input-wrap">
          <span className="input-icon"><UserIcon /></span>
          <input
            id="player-name"
            className="field"
            value={name}
            maxLength={12}
            autoComplete="off"
            placeholder="Enter your name"
            onChange={(e) => {
              onName(e.target.value);
              setWarn(false);
            }}
          />
        </div>

        <div className="cta-row">
          <button className="btn primary" onClick={() => start("/practice")}>
            <FlagIcon />
            Practice race
          </button>
          <button className="btn" onClick={() => start("/online")}>
            <GlobeIcon />
            Online race
          </button>
        </div>

        {warn && <p className="warn" role="alert">Please enter your name</p>}
      </div>
    </section>
  );
}