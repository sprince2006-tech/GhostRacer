import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { supabase } from "../lib/supabase.js";
import { rowsFor, put, remove } from "../lib/rooms.js";
import { makePassage } from "../lib/words.js";
import { PALETTE } from "../lib/colors.js";
import { SIZES } from "../lib/sizes.js";
import { useTyper } from "../hooks/useTyper.js";
import Track from "../components/Track.jsx";
import Passage from "../components/Passage.jsx";
import TypeInput from "../components/TypeInput.jsx";
import Keyboard from "../components/Keyboard.jsx";
import Popup from "../components/Popup.jsx";
import Sizes from "../components/Sizes.jsx";

const ME = Math.random().toString(36).slice(2, 10);
const SEND_EVERY_MS = 250;

export default function Online({ name }) {
  const { code } = useParams();

  if (!supabase) {
    return (
      <section className="panel">
        <h2>Online race</h2>
        <p className="notice">Add VITE_SUPABASE_URL and VITE_SUPABASE_KEY to your .env file to enable online races.</p>
      </section>
    );
  }

  return code ? <Room code={code} name={name} /> : <Entry name={name} />;
}

function useRunner() {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  async function run(fn) {
    setBusy(true);
    setMessage("");
    try {
      await fn();
    } catch {
      setMessage("Something went wrong. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }
  return { busy, message, setMessage, run };
}

// Create a race or join one by code
function Entry({ name }) {
  const navigate = useNavigate();
  const [color, setColor] = useState(0);
  const [joinCode, setJoinCode] = useState("");
  const { busy, message, setMessage, run } = useRunner();

  const createRace = () =>
    run(async () => {
      let c;
      let taken = true;
      while (taken) {
        c = String(100000 + Math.floor(Math.random() * 900000));
        taken = (await rowsFor(c)).length > 0;
      }
      await put(`rooms/${c}`, { host: ME, status: "lobby", round: 0, text: "" });
      navigate(`/online/${c}`, { state: { color } });
    });

  const joinRace = () => {
    if (!/^\d{6}$/.test(joinCode)) return setMessage("Enter the 6-digit code.");
    navigate(`/online/${joinCode}`, { state: { color } });
  };

  return (
    <section className="panel">
      <h2>Online race</h2>
      <p>Racing as <b>{name}</b>. Up to 6 players, one lane each.</p>
      <div className="swatches" role="group" aria-label="Car colour">
        {PALETTE.map((c, i) => (
          <button
            key={c}
            className="sw"
            style={{ background: c }}
            aria-label={`Car colour ${i + 1}`}
            aria-pressed={color === i}
            onClick={() => setColor(i)}
          />
        ))}
      </div>
      <button className="btn primary wide" onClick={createRace} disabled={busy}>Create race</button>
      <div className="divider">or</div>
      <input
        className="field"
        inputMode="numeric"
        maxLength={6}
        placeholder="6-digit code"
        aria-label="Race code"
        value={joinCode}
        onChange={(e) => setJoinCode(e.target.value.replace(/\D/g, ""))}
      />
      <button className="btn wide" onClick={joinRace} disabled={busy}>Join race</button>
      {message && <p className="notice">{message}</p>}
    </section>
  );
}

// One race room: join, lobby, then the race
function Room({ code, name }) {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [color] = useState(state?.color ?? 0);
  const [room, setRoom] = useState(null);
  const [players, setPlayers] = useState({});
  const [size, setSize] = useState("medium");
  const { busy, message, setMessage, run } = useRunner();

  // Full load, used once when joining
  const load = useCallback(async () => {
    const rows = await rowsFor(code);
    let r = null;
    const p = {};
    rows.forEach((row) => {
      if (row.path === `rooms/${code}`) r = row.data;
      else p[row.path.split("/").pop()] = row.data;
    });
    setRoom(r);
    setPlayers(p);
    if (!r) setMessage("No race found with that code.");
  }, [code]);

  // Join on open, then apply live changes directly (no full reload)
  useEffect(() => {
    let active = true;
    let channel = null;
    const roomPath = `rooms/${code}`;

    (async () => {
      try {
        const rows = await rowsFor(code);
        const r = rows.find((x) => x.path === roomPath);
        if (!r) return setMessage("No race found with that code.");

        const others = rows.filter((x) => x.path.includes("/players/") && !x.path.endsWith(`/${ME}`));
        const alreadyIn = rows.some((x) => x.path.endsWith(`/${ME}`));
        if (others.length >= 6) return setMessage("That race is full (6 players).");
        if (r.data.status !== "lobby" && !alreadyIn) return setMessage("That race has already started.");

        const used = others.map((x) => x.data.color);
        const col = used.includes(color) ? [0, 1, 2, 3, 4, 5].find((i) => !used.includes(i)) : color;
        await put(`${roomPath}/players/${ME}`, {
          name,
          color: col,
          joined: Date.now(),
          pos: 0,
          time: 0,
          round: 0,
        });
        if (!active) return;

        channel = supabase
          .channel(`race-${code}-${ME}`)
          .on("postgres_changes", { event: "*", schema: "public", table: "docs" }, (e) => {
            const path = e.new?.path || e.old?.path || "";
            if (path !== roomPath && !path.startsWith(roomPath + "/")) return;

            if (path === roomPath) {
              if (e.new?.data) setRoom(e.new.data);
              return;
            }

            const id = path.split("/").pop();
            if (e.eventType === "DELETE") {
              setPlayers((prev) => {
                const next = { ...prev };
                delete next[id];
                return next;
              });
            } else if (e.new?.data) {
              setPlayers((prev) => ({ ...prev, [id]: e.new.data }));
            }
          })
          .subscribe();

        await load();
      } catch {
        if (active) setMessage("Could not join. Check your connection and try again.");
      }
    })();

    return () => {
      active = false;
      if (channel) supabase.removeChannel(channel);
    };
  }, [code]);

  // Remove my player record when the tab closes
  useEffect(() => {
    const bye = () => remove(`rooms/${code}/players/${ME}`);
    addEventListener("pagehide", bye);
    return () => removeEventListener("pagehide", bye);
  }, [code]);

  const leave = () => {
    remove(`rooms/${code}/players/${ME}`);
    navigate("/online");
  };

  if (!room) {
    return (
      <section className="panel">
        <p>{message || "Joining race…"}</p>
        <Link className="btn" to="/online">Back</Link>
      </section>
    );
  }

  const list = Object.entries(players).sort((a, b) => a[1].joined - b[1].joined);
  const isHost = room.host === ME;

  if (room.status === "lobby") {
    return (
      <section className="panel">
        <p className="eyebrow">Race code</p>
        <h2 className="code">{code}</h2>
        <p>Share this code with friends.</p>

        <ul className="roster">
          {list.map(([id, p]) => (
            <li key={id}>
              <span className="dot" style={{ background: PALETTE[p.color] }} />
              {p.name}
              {id === ME ? " (you)" : ""}
              {id === room.host ? " · host" : ""}
            </li>
          ))}
        </ul>

        {isHost ? (
          <>
            <Sizes value={size} onChange={setSize} />
            <button
              className="btn primary wide"
              disabled={busy || list.length < 1}
              onClick={() =>
                run(() =>
                  put(`rooms/${code}`, {
                    ...room,
                    status: "racing",
                    round: room.round + 1,
                    text: makePassage(SIZES[size].words),
                  })
                )
              }
            >
              Start race
            </button>
          </>
        ) : (
          <p>Waiting for the host to start…</p>
        )}

        <button className="btn ghost" onClick={leave}>Leave race</button>
        {message && <p className="notice">{message}</p>}
      </section>
    );
  }

  return (
    <OnlineRace
      key={room.round}
      code={code}
      room={room}
      list={list}
      me={players[ME]}
      isHost={isHost}
      onBack={() => run(() => put(`rooms/${code}`, { ...room, status: "lobby" }))}
      onLeave={leave}
    />
  );
}

function OnlineRace({ code, room, list, me, isHost, onBack, onLeave }) {
  const text = room.text ?? "";
  const total = text.length || 1;
  const base = me ?? { name: "Racer", color: 0, joined: Date.now() };

  // Send progress at most about four times a second. The finish is always sent at once.
  const sender = useRef({ last: 0, timer: null, data: null });

  const sendProgress = (p) => {
    const s = sender.current;
    s.data = {
      ...base,
      pos: p.typed,
      time: p.done ? p.elapsedMs : 0,
      round: room.round,
    };
    const write = () => {
      s.last = Date.now();
      s.timer = null;
      put(`rooms/${code}/players/${ME}`, s.data).catch(() => {});
    };
    if (p.done) {
      clearTimeout(s.timer);
      return write();
    }
    const wait = SEND_EVERY_MS - (Date.now() - s.last);
    if (wait <= 0) write();
    else if (!s.timer) s.timer = setTimeout(write, wait);
  };

  const typer = useTyper(text, sendProgress);

  // My live progress comes from typing. Others' come from the database, for this round only.
  const progressOf = (id, p) => {
    if (id === ME) return typer.typed;
    return p.round === room.round ? p.pos || 0 : 0;
  };

  // Finish time in ms, or 0 if not finished in this round
  const finishOf = (id, p) => {
    if (id === ME) return typer.done ? typer.elapsedMs : 0;
    return p.round === room.round ? p.time || 0 : 0;
  };

  const withStats = list.map(([id, p]) => ({
    id,
    p,
    pos: progressOf(id, p),
    time: finishOf(id, p),
  }));

  const winner = withStats
    .filter((r) => r.time > 0)
    .sort((a, b) => a.time - b.time)[0];

  // Leaderboard: finished players first (fastest first), then the rest by progress
  const standings = [...withStats].sort((a, b) => {
    const at = a.time > 0 ? a.time : Infinity;
    const bt = b.time > 0 ? b.time : Infinity;
    if (at !== bt) return at - bt;
    return b.pos - a.pos;
  });

  const lanes = withStats.map((r) => ({
    label: r.p.name + (r.id === ME ? " (you)" : ""),
    color: PALETTE[r.p.color] ?? "#888",
    progress: r.pos / total,
  }));

  return (
    <section className="race">
      <div className="race-top">
        <span><b>{typer.wpm}</b> WPM</span>
        <span>Race {room.round} · {list.length} players</span>
        <span>{typer.accuracy}% accuracy</span>
      </div>
      <Track lanes={lanes} />
      <TypeInput onType={typer.handle}>
        <Passage text={text} typed={typer.typed} />
      </TypeInput>
      <Keyboard next={typer.next} />

      {winner && (
        <Popup
          title={`${winner.p.name} wins!`}
          actions={
            <>
              {isHost && <button className="btn primary" onClick={onBack}>Back to lobby</button>}
              <button className="btn" onClick={onLeave}>Leave</button>
            </>
          }
        >
          <ol className="board">
            {standings.map((r, i) => {
              const finished = r.time > 0;
              const wpm = finished ? Math.round(text.length / 5 / (r.time / 60000)) : null;
              const pct = Math.round((r.pos / total) * 100);
              return (
                <li key={r.id}>
                  <span className="rank">{i + 1}</span>
                  <span className="dot" style={{ background: PALETTE[r.p.color] ?? "#888" }} />
                  <span className="bname">
                    {r.p.name}
                    {r.id === ME ? " (you)" : ""}
                  </span>
                  <span className="bscore">{finished ? `${wpm} WPM` : `${pct}%`}</span>
                </li>
              );
            })}
          </ol>
        </Popup>
      )}
    </section>
  );
}