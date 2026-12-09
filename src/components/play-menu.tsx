import spaceCardBack from "../assets/space-cards/00-card-back.svg";
import medievalCardBack from "../assets/medieval-cards/00-card-back.svg";

const themes = [
  { id: "space", name: "Space", image: spaceCardBack },
  { id: "medieval", name: "Medieval", image: medievalCardBack },
];

const Menu = () => {
  return (
    <section className="flex gap-8">
      {themes.map((theme) => (
        <button
          key={theme.id}
          type="button"
          className={theme.id}
          onClick={() => {}}
        >
          <img
            draggable={false}
            src={theme.image}
            alt={"Image not found."}
            className="w-75 h-100"
          />
          {theme.name}
        </button>
      ))}
    </section>
  );
};

export default Menu;
