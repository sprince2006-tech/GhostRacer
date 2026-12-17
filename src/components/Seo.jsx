import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE = "https://playghostracer.vercel.app";

const PAGES = {
  "/": {
    title: "Ghost Racer – Free Typing Speed Race Game",
    description: "Ghost Racer is a free typing game. Race your own ghost to beat your best WPM, or race up to six friends live in one room.",
  },
  "/practice": {
    title: "Typing Practice Race – Ghost Racer",
    description: "Practise typing against a ghost that runs at your best speed. Short, medium and long races with a live keyboard guide.",
  },
  "/online": {
    title: "Online Typing Race with Friends – Ghost Racer",
    description: "Create a typing race room with a 6-digit code and race up to six friends live. Each player gets a lane and a leaderboard.",
  },
};

function setMeta(attr, key, value) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", value);
}

export default function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const isRoom = pathname.startsWith("/online/");
    const key = isRoom ? "/online" : PAGES[pathname] ? pathname : "/";
    const page = PAGES[key];
    const url = `${SITE}${key === "/" ? "/" : key}`;

    document.title = page.title;
    setMeta("name", "description", page.description);
    setMeta("name", "robots", isRoom ? "noindex, nofollow" : "index, follow");
    setMeta("property", "og:title", page.title);
    setMeta("property", "og:description", page.description);
    setMeta("property", "og:url", url);
    setMeta("name", "twitter:title", page.title);
    setMeta("name", "twitter:description", page.description);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", url);
  }, [pathname]);

  return null;
}