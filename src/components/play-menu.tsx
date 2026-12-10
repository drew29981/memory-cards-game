import spaceCardBack from "../assets/space-cards/00-card-back.svg";
import medievalCardBack from "../assets/medieval-cards/00-card-back.svg";
import Start from "./play-start";
import { useState } from "react";

const themes = [
  { id: "space", name: "Space", image: spaceCardBack },
  { id: "medieval", name: "Medieval", image: medievalCardBack },
];

const Menu = () => {
  const [state, setState] = useState("menu");
  return (
    <section className="flex gap-8">
      {state === "menu" ? (
        themes.map((theme) => (
          <button
            key={theme.id}
            type="button"
            className={theme.id}
            onClick={() => {
              setState(theme.id);
            }}
          >
            <img
              draggable={false}
              src={theme.image}
              alt={"Image not found."}
              className="w-75 h-100"
            />
            {theme.name}
          </button>
        ))
      ) : (
        <Start
          id={state}
          onBack={() => {
            setState("menu");
          }}
        ></Start>
      )}
    </section>
  );
};

export default Menu;
