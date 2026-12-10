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
  onBack: () => void;
}
const Start = (theme: Theme) => {
  const { back, faces } = themes[theme.id];
  const [deck, setDeck] = useState(() => newDeck(faces));
  const [activeCards, setActiveCards] = useState<number[]>([]);
  const [matchedCards, setMatchedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const bestKey = `best-${theme.id}`;
  const [best, setBest] = useState<number | null>(() => {
    const saved = localStorage.getItem(bestKey);
    return saved ? Number(saved) : null;
  });
  const won = matchedCards.length === deck.length;

  function playAgain() {
    setDeck(newDeck(faces));
    setActiveCards([]);
    setMatchedCards([]);
    setMoves(0);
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

    const newMoves = moves + 1;
    setMoves(newMoves);
    const [a, b] = next;
    if (deck[a] === deck[b]) {
      const matched = [...matchedCards, a, b];
      setMatchedCards(matched);
      setActiveCards([]);
      if (
        matched.length === deck.length &&
        (best === null || newMoves < best)
      ) {
        setBest(newMoves);
        localStorage.setItem(bestKey, String(newMoves));
      }
    } else {
      setTimeout(() => setActiveCards([]), 1000);
    }
  }

  return (
    <section className="relative">
      <div className="absolute bottom-full mb-4 flex w-full justify-between">
        <div className="flex items-end gap-4">
          <button
            type="button"
            aria-label="Back to menu"
            className="text-2xl leading-tight text-(--text-h)"
            onClick={theme.onBack}
          >
            ←
          </button>
          <p className="flex flex-col items-start leading-tight">
            <span className="text-xs uppercase tracking-wider">Moves</span>
            <span className="text-2xl font-semibold text-(--text-h)">
              {moves}
            </span>
          </p>
        </div>
        <p className="flex flex-col items-end leading-tight">
          <span className="text-xs uppercase tracking-wider">Best</span>
          <span className="text-2xl font-semibold text-(--text-h)">
            {best ?? "–"}
          </span>
        </p>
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
      {won && (
        <div className="absolute top-full mt-4 flex w-full flex-col items-center gap-2">
          <p className="text-(--text-h)">You won in {moves} moves!</p>
          <button
            type="button"
            onClick={playAgain}
            className="cursor-pointer rounded-md border border-(--border) px-6 py-2 font-semibold text-(--text-h) transition active:scale-95"
          >
            Play again
          </button>
        </div>
      )}
    </section>
  );
};

export default Start;
