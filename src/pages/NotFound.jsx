import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="panel">
      <h2>Page not found</h2>
      <Link className="btn primary" to="/">Go home</Link>
    </section>
  );
}