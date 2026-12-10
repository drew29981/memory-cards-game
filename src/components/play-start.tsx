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
}
const Start = (theme: Theme) => {
  const { back, faces } = themes[theme.id];
  const [deck] = useState(() => newDeck(faces));
  const [activeCards, setActiveCards] = useState<number[]>([]);
  const [matchedCards, setMatchedCards] = useState<number[]>([]);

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

    const [a, b] = next;
    if (deck[a] === deck[b]) {
      setMatchedCards([...matchedCards, a, b]);
      setActiveCards([]);
    } else {
      setTimeout(() => setActiveCards([]), 1000);
    }
  }

  return (
    <section>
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
    </section>
  );
};

export default Start;
