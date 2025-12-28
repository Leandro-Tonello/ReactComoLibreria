const person = { // objeto literal
    name: 'Tony',
    age: 45,
    key: 'Ironman'
};

const { name: heroName, age, key } = person; // destructuring
console.log(heroName, age, key); // Tony 45 Ironman

interface Hero { // definir interfaz
    name: string;
    age: number;
    key: string;
    rank?: string;
}

const mapHeroData = ({ name, age, rank = 'Sin rango', key }: Hero) => { // funcion con destructuring en parametros, valor por defecto para rank, y tipado de interfaz
    return {
        keyName: key,
        user: { 
            name,
            age
        },
        rank: rank,
    };
};

const{
    rank,
    keyName,
    user
} = mapHeroData( person ); // destructuring del objeto retornado por la funcion

const { name } = user; // destructuring del objeto user
console.log( {rank, keyName, name, age} );
// { rank: 'Sin rango', keyName: 'Ironman', name: 'Tony', age: 45 }

