import { useEffect, useMemo, useState } from "react";
import { makePassage } from "../lib/words.js";
import { SIZES } from "../lib/sizes.js";
import { useTyper } from "../hooks/useTyper.js";
import Track from "../components/Track.jsx";
import Passage from "../components/Passage.jsx";
import TypeInput from "../components/TypeInput.jsx";
import Keyboard from "../components/Keyboard.jsx";
import Popup from "../components/Popup.jsx";
import Sizes from "../components/Sizes.jsx";

const DEFAULT_GHOST_WPM = 35;

export default function Practice({ name, best, onBest }) {
  const [size, setSize] = useState("short");
  const [round, setRound] = useState(0);
  const text = useMemo(() => makePassage(SIZES[size].words), [size, round]);

  return (
    <section className="race">
      <Sizes value={size} onChange={setSize} />
      <Round
        key={`${size}-${round}`}
        text={text}
        name={name}
        ghostWpm={best || DEFAULT_GHOST_WPM}
        onBest={onBest}
        onAgain={() => setRound((r) => r + 1)}
      />
    </section>
  );
}

function Round({ text, name, ghostWpm, onBest, onAgain }) {
  const typer = useTyper(text);
  const [winner, setWinner] = useState(null);

  const ghostPos = Math.min(text.length, Math.floor((ghostWpm * 5 * typer.elapsedMs) / 60000));

  // Decide the winner on each render. Once decided, nothing changes.
  useEffect(() => {
    if (winner || !typer.startAt) return;
    if (typer.done) return setWinner("me");
    if (ghostPos >= text.length) {
      typer.stop();
      setWinner("ghost");
    }
  });

  useEffect(() => {
    if (winner === "me" && typer.accuracy >= 85) onBest(typer.wpm);
  }, [winner]);

  const lanes = [
    { label: name, color: "#e0412b", progress: typer.typed / text.length },
    { label: `Ghost · ${ghostWpm} WPM`, color: "#ffffff", progress: ghostPos / text.length, ghost: true },
  ];

  return (
    <>
      <div className="race-top">
        <span><b>{typer.wpm}</b> WPM</span>
        <span>{typer.accuracy}% accuracy</span>
      </div>
      <Track lanes={lanes} />
      <TypeInput onType={typer.handle}>
        <Passage text={text} typed={typer.typed} />
      </TypeInput>
      <Keyboard next={typer.next} />

      {winner && (
        <Popup
          title={winner === "ghost" ? "Ghost wins" : `${name} wins!`}
          actions={
            <button className="btn primary" onClick={onAgain}>Race again</button>
          }
        >
          <p>
            {winner === "ghost"
              ? `The ghost finished at ${ghostWpm} WPM. You reached ${typer.typed} of ${text.length} characters.`
              : `You beat the ghost at ${typer.wpm} WPM with ${typer.accuracy}% accuracy.`}
          </p>
        </Popup>
      )}
    </>
  );
}