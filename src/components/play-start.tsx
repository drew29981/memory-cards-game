import { useState } from "react";

const spaceFiles = import.meta.glob<string>("../assets/space-cards/*.svg", {
  eager: true,
  import: "default",
});
const medievalFiles = import.meta.glob<string>(
  "../assets/medieval-cards/*.svg",
  { eager: true, import: "default" },
);

function loadTheme(files: Record<string, string>) {
  const entries = Object.entries(files);
  const isBack = (path: string) => path.endsWith("00-card-back.svg");
  return {
    back: entries.find(([path]) => isBack(path))![1],
    faces: entries.filter(([path]) => !isBack(path)).map(([, src]) => src),
  };
}

const themes: Record<string, { back: string; faces: string[] }> = {
  space: loadTheme(spaceFiles),
  medieval: loadTheme(medievalFiles),
};

// fisher-yates shuffle
function shuffle(cards: string[]) {
  const copy = [...cards];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function newDeck(faces: string[]) {
  const picked = shuffle(faces).slice(0, 6);
  return shuffle([...picked, ...picked]);
}

interface Theme {
  id: string;
  players: number;
  onBack: () => void;
}
const Start = (theme: Theme) => {
  const { back, faces } = themes[theme.id];
  const [deck, setDeck] = useState(() => newDeck(faces));
  const [activeCards, setActiveCards] = useState<number[]>([]);
  const [matchedCards, setMatchedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState([0, 0]);
  const [pairs, setPairs] = useState([0, 0]);
  const [turn, setTurn] = useState(0);
  const bestKey = `best-${theme.id}`;
  const [best, setBest] = useState<number | null>(() => {
    const saved = localStorage.getItem(bestKey);
    return saved ? Number(saved) : null;
  });
  const won = matchedCards.length === deck.length;
  const [closed, setClosed] = useState(false);

  function playAgain() {
    setDeck(newDeck(faces));
    setActiveCards([]);
    setMatchedCards([]);
    setMoves([0, 0]);
    setPairs([0, 0]);
    setTurn(0);
    setClosed(false);
  }

  function flip(i: number) {
    if (
      activeCards.length === 2 ||
      activeCards.includes(i) ||
      matchedCards.includes(i)
    ) {
      return;
    }
    const next = [...activeCards, i];
    setActiveCards(next);
    if (next.length < 2) return;

    const newMoves = [...moves];
    newMoves[turn]++;
    setMoves(newMoves);
    const [a, b] = next;
    if (deck[a] === deck[b]) {
      const matched = [...matchedCards, a, b];
      const newPairs = [...pairs];
      newPairs[turn]++;
      setMatchedCards(matched);
      setPairs(newPairs);
      setActiveCards([]);
      if (
        theme.players === 1 &&
        matched.length === deck.length &&
        (best === null || newMoves[0] < best)
      ) {
        setBest(newMoves[0]);
        localStorage.setItem(bestKey, String(newMoves[0]));
      }
    } else {
      setTimeout(() => {
        setActiveCards([]);
        if (theme.players === 2) setTurn(1 - turn);
      }, 1000);
    }
  }

  function plural(n: number, word: string) {
    return `${n} ${word}${n === 1 ? "" : "s"}`;
  }

  function playerStat(p: number) {
    const active = !won && turn === p;
    return (
      <p
        className={`flex flex-col leading-tight transition-opacity ${
          p === 0 ? "items-start" : "items-end"
        } ${active || won ? "" : "opacity-40"}`}
      >
        <span className="flex items-center gap-1.5 text-xs uppercase tracking-wider">
          {active && (
            <span className="size-2 rounded-full bg-[#d4a537] shadow-[0_0_6px_#d4a537]"></span>
          )}
          Player {p + 1}
        </span>
        <span className="text-2xl font-semibold text-(--text-h)">
          {pairs[p]}
          <span className="ml-1 text-xs font-normal text-(--text)">
            {pairs[p] === 1 ? "pair" : "pairs"}
          </span>
        </span>
        <span className="text-xs">{plural(moves[p], "move")}</span>
      </p>
    );
  }

  function winMessage() {
    if (theme.players === 1) return `You won in ${plural(moves[0], "move")}!`;
    const [p1, p2] = pairs;
    if (p1 === p2) return `It's a tie, ${plural(p1, "pair")} each!`;
    return `Player ${p1 > p2 ? 1 : 2} wins, ${Math.max(p1, p2)} to ${Math.min(p1, p2)}!`;
  }

  return (
    <section className="relative">
      <div className="absolute bottom-full mb-4 flex w-full items-end justify-between">
        <div className="flex items-end gap-4">
          <button
            type="button"
            aria-label="Back to menu"
            className="cursor-pointer text-2xl leading-tight text-(--text-h)"
            onClick={theme.onBack}
          >
            ←
          </button>
          {theme.players === 1 ? (
            <p className="flex flex-col items-start leading-tight">
              <span className="text-xs uppercase tracking-wider">Moves</span>
              <span className="text-2xl font-semibold text-(--text-h)">
                {moves[0]}
              </span>
            </p>
          ) : (
            playerStat(0)
          )}
        </div>
        {theme.players === 1 ? (
          <p className="flex flex-col items-end leading-tight">
            <span className="text-xs uppercase tracking-wider">Best</span>
            <span className="text-2xl font-semibold text-(--text-h)">
              {best ?? "–"}
            </span>
          </p>
        ) : (
          playerStat(1)
        )}
      </div>
      <section className="cards-container gap-2 grid grid-cols-4 grid-rows-3">
        {deck.map((c, i) => {
          const faceUp = activeCards.includes(i) || matchedCards.includes(i);
          return (
            <button
              key={i}
              type="button"
              className={theme.id}
              onClick={() => flip(i)}
            >
              <img
                src={faceUp ? c : back}
                alt={`Image not found.`}
                className="w-30"
              ></img>
            </button>
          );
        })}
      </section>
      {won && !closed && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 rounded-lg bg-(--bg)/30 backdrop-blur-sm">
          <button
            type="button"
            aria-label="Close"
            onClick={() => {
              setClosed(true);
            }}
            className="absolute top-2 right-2 flex size-8 cursor-pointer items-center justify-center rounded-md border border-(--border) bg-(--bg) text-lg text-(--text-h) transition hover:bg-(--text-h) hover:text-(--bg) active:scale-95"
          >
            ✕
          </button>
          <p className="px-4 text-center text-xl font-semibold text-(--text-h)">
            {winMessage()}
          </p>
          <button
            type="button"
            onClick={playAgain}
            className="cursor-pointer rounded-md border border-(--border) bg-(--bg) px-6 py-2 font-semibold text-(--text-h) transition active:scale-95"
          >
            Play again
          </button>
        </div>
      )}
    </section>
  );
};

export default Start;
