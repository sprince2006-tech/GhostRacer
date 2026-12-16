import { Link, NavLink } from "react-router-dom";

const LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/practice", label: "Practice" },
  { to: "/online", label: "Online race" },
];

export default function Navbar({ name, best }) {
  return (
    <header className="nav">
      <Link to="/" className="brand">
        <span className="checker" aria-hidden="true" />
        Ghost <span className="red">Racer</span>
      </Link>
      <nav aria-label="Main">
        {LINKS.map((l) => (
          <NavLink key={l.to} to={l.to} end={l.end}>
            {l.label}
          </NavLink>
        ))}
      </nav>
      <span className="pill">
        <span className="avatar" aria-hidden="true" />
        {name || "Guest"} - {best ? `${best} WPM` : "no best yet"}
      </span>
    </header>
  );
}