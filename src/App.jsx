import { lazy, Suspense, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import NameGate from "./components/NameGate.jsx";
import Seo from "./components/Seo.jsx";
import Home from "./pages/Home.jsx";
import NotFound from "./pages/NotFound.jsx";

// Loaded only when the page is opened. Online also loads the Supabase library.
const Practice = lazy(() => import("./pages/Practice.jsx"));
const Online = lazy(() => import("./pages/Online.jsx"));

export default function App() {
  const location = useLocation();
  const [name, setName] = useState(() => localStorage.getItem("gr-name") || "");
  const [best, setBest] = useState(() => Number(localStorage.getItem("gr-best")) || 0);

  const trimmed = name.trim();
  const hasName = trimmed.length >= 2;
  const isRace = /^\/(practice|online)/.test(location.pathname);

  const saveName = (value) => {
    setName(value);
    localStorage.setItem("gr-name", value);
  };

  const saveBest = (wpm) => {
    const rounded = Math.round(wpm);
    if (rounded > best) {
      setBest(rounded);
      localStorage.setItem("gr-best", String(rounded));
    }
  };

  // Race pages need a name first
  const needName = (page) =>
    hasName ? page : <NameGate onConfirm={saveName} />;

  return (
    <div className="app">
      <Seo />
      <Navbar name={trimmed} best={best} />
      <main className={isRace ? "fixed" : ""}>
        <Suspense fallback={<p className="notice">Loading…</p>}>
          <Routes>
            <Route
              path="/"
              element={<Home name={name} onName={saveName} hasName={hasName} />}
            />
            <Route
              path="/practice"
              element={needName(<Practice name={trimmed} best={best} onBest={saveBest} />)}
            />
            <Route path="/online" element={needName(<Online name={trimmed} />)} />
            <Route path="/online/:code" element={needName(<Online name={trimmed} />)} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
    </div>
  );
}