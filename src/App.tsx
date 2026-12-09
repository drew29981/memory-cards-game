import { useState } from "react";
import "./App.css";
import Menu from "./components/play-menu";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <section id="center">
        <Menu></Menu>
      </section>
    </>
  );
}

export default App;
