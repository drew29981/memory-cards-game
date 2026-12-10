import spaceCardBack from "../assets/space-cards/00-card-back.svg";
import medievalCardBack from "../assets/medieval-cards/00-card-back.svg";
import Start from "./play-start";
import { useState } from "react";

const themes = [
  {
    id: "space",
    name: "Space",
    image: spaceCardBack,
    glow: "group-hover:drop-shadow-[0_0_6px_#7950f2] group-focus-visible:drop-shadow-[0_0_6px_#7950f2] group-active:drop-shadow-[0_0_14px_#7950f2]",
  },
  {
    id: "medieval",
    name: "Medieval",
    image: medievalCardBack,
    glow: "group-hover:drop-shadow-[0_0_6px_#d4a537] group-focus-visible:drop-shadow-[0_0_6px_#d4a537] group-active:drop-shadow-[0_0_14px_#d4a537]",
  },
];

const modes = [
  {
    players: 1,
    name: "Single player",
    info: "Match in as few moves as you can.",
    swords: [45],
  },
  {
    players: 2,
    name: "Two players",
    info: "Take turns matching. Match and you go again.",
    swords: [45, -45],
  },
];

const Swords = ({ angles }: { angles: number[] }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="size-6">
    {angles.map((angle) => (
      <g key={angle} transform={`rotate(${angle} 12 12)`}>
        <path d="M12 2 L13.5 5 V15 H10.5 V5 Z" />
        <rect x="7" y="15" width="10" height="2" rx="1" />
        <rect x="11" y="17" width="2" height="4" />
        <circle cx="12" cy="22" r="1.3" />
      </g>
    ))}
  </svg>
);

const Menu = () => {
  const [state, setState] = useState("menu");
  const [players, setPlayers] = useState(1);
  const [toast, setToast] = useState<{ id: number; players: number } | null>(
    null,
  );
  const toastMode = modes.find((m) => m.players === toast?.players);

  return (
    <>
      <section className="relative flex gap-8">
        {state === "menu" ? (
          <>
            <div className="absolute bottom-full left-1/2 mb-4 flex -translate-x-1/2 gap-2">
              {modes.map((mode) => {
                const selected = players === mode.players;
                return (
                  <div key={mode.players} className="group relative">
                    <button
                      type="button"
                      aria-label={mode.name}
                      aria-pressed={selected}
                      className={`cursor-pointer rounded-md border p-2 transition active:scale-95 ${
                        selected
                          ? "border-[#d4a537] bg-[#d4a537]/15 text-[#d4a537]"
                          : "border-(--border) hover:text-(--text-h)"
                      }`}
                      onClick={() => {
                        if (selected) return;
                        setPlayers(mode.players);
                        setToast({ id: Date.now(), players: mode.players });
                      }}
                    >
                      <Swords angles={mode.swords} />
                    </button>
                    <div
                      role="tooltip"
                      className="pointer-events-none absolute top-full left-1/2 z-10 mt-2 w-52 -translate-x-1/2 rounded-md border border-(--border) bg-(--bg) px-3 py-2 text-left text-sm leading-snug opacity-0 shadow-(--shadow) transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"
                    >
                      <span className="block font-semibold text-(--text-h)">
                        {mode.name}
                      </span>
                      {mode.info}
                    </div>
                  </div>
                );
              })}
            </div>
            {themes.map((theme) => (
              <button
                key={theme.id}
                type="button"
                className={`${theme.id} group min-w-0 flex-1 cursor-pointer`}
                onClick={() => {
                  setState(theme.id);
                }}
              >
                <img
                  draggable={false}
                  src={theme.image}
                  alt={"Image not found."}
                  className={`w-75 transition duration-300 ease-in-out ${theme.glow}`}
                />
                {theme.name}
              </button>
            ))}
          </>
        ) : (
          <Start
            id={state}
            players={players}
            onBack={() => {
              setState("menu");
            }}
          ></Start>
        )}
      </section>
      {toast && toastMode && (
        <div
          key={toast.id}
          role="status"
          className="mode-toast fixed right-4 bottom-4 z-20 flex max-w-[calc(100vw-2rem)] items-center gap-3 rounded-lg border border-[#8a6a1c] bg-linear-to-br from-[#f3d27a] to-[#d4a537] px-4 py-3 text-left text-[#3b2a08] shadow-[0_8px_24px_rgba(212,165,55,0.45)]"
          onAnimationEnd={() => {
            setToast(null);
          }}
        >
          <Swords angles={toastMode.swords} />
          <span className="leading-snug">
            <span className="block font-semibold">{toastMode.name}</span>
            <span className="text-sm">{toastMode.info}</span>
          </span>
        </div>
      )}
    </>
  );
};

export default Menu;
