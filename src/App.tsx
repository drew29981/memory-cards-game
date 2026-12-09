import { useState, useRef } from "react";
import "./App.css";
import Menu from "./components/play-menu";
import Start from "./components/play-start";

type GameState = "menu" | "playing";

function App() {
  const [count, setCount] = useState(0);
  const state = useRef<GameState>("menu");

  return (
    <>
      <section id="center">
        {state.current === "menu" ? <Menu></Menu> : <Start></Start>}
      </section>
    </>
  );
}

export default App;
