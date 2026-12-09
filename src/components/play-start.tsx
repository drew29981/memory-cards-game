import type { ReactNode } from "react";
import spaceCardBack from "../assets/space-cards/00-card-back.svg";
import spaceCardRocket from "../assets/space-cards/01-rocket.svg";
import spaceCardPlanet from "../assets/space-cards/02-planet.svg";
import spaceCardSun from "../assets/space-cards/03-sun.svg";
import spaceCardComet from "../assets/space-cards/04-comet.svg";
import spaceCardUfo from "../assets/space-cards/05-ufo.svg";
import spaceCardSatellite from "../assets/space-cards/06-satellite.svg";
import spaceCardMoon from "../assets/space-cards/07-moon.svg";
import spaceCardStar from "../assets/space-cards/08-star.svg";
import spaceCardGalaxy from "../assets/space-cards/09-galaxy.svg";
import spaceCardAlien from "../assets/space-cards/10-alien.svg";
import spaceCardTelescope from "../assets/space-cards/11-telescope.svg";
import spaceCardAstronaut from "../assets/space-cards/12-astronaut.svg";
import medievalCardBack from "../assets/medieval-cards/00-card-back.svg";

const cards = [
  spaceCardRocket,
  spaceCardPlanet,
  spaceCardSun,
  spaceCardComet,
  spaceCardUfo,
  spaceCardSatellite,
  spaceCardMoon,
  spaceCardStar,
  spaceCardGalaxy,
  spaceCardAlien,
  spaceCardTelescope,
  spaceCardAstronaut,
];

interface Theme {
  id: string;
}
const Start = (theme: Theme) => {
  function grid(cards: string[]) {
    return (
      <section className="cards-container gap-2 grid grid-cols-4 grid-rows-3">
        {cards.map((c, i) => {
          return (
            <button key={i} className={theme.id}>
              <img src={c} alt={`Image ${i} not found.`} className="w-30"></img>
            </button>
          );
        })}
      </section>
    );
  }
  return <section>{grid(cards)}</section>;
};

export default Start;
