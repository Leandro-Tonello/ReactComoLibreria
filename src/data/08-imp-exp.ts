import { heroes, type Hero } from "./heroes.data"

const getHeroById = (id: number): Hero | undefined => {
     const hero = heroes.find( ( hero ) => hero.id === id );
        return hero;
}

console.log( getHeroById(1) ); // { id: 1, name: 'Batman', owner: 'DC' }
