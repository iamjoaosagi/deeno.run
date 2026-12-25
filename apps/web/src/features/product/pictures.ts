import barber from "./art/barber.webp"
import coffee from "./art/coffee.webp"
import counter from "./art/counter.webp"
import dough from "./art/dough.webp"
import oven from "./art/oven.webp"
import plants from "./art/plants.webp"
import shelf from "./art/shelf.webp"
import shoes from "./art/shoes.webp"

/** Example posts, painted in the same style as the hero. */
export const pictures = {
    barber,
    coffee,
    counter,
    dough,
    oven,
    plants,
    shelf,
    shoes,
}

export type Picture = keyof typeof pictures
