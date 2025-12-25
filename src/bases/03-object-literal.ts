interface Person {
    firstname: string;
    lastname: string;
    age: number; 
    address: Address;   
    };

interface Address {
    postalCode: string;
    city: string;
}


const ironman : Person = {
    firstname: 'Tony',
    lastname: 'Stark',
    age: 30,
    address: {
        postalCode: '10880, 90265',
        city: 'Malibu, California'
    }
};

const spiderman: Person = {
    firstname: "Peter",
    lastname: "Parker",
    age: 21,
    address: {
        postalCode: '03501, 11375',
        city: 'New York, New York'
    }
};

const hulk = structuredClone(ironman); // rompe referencia completa
hulk.firstname = 'Bruce';
hulk.lastname = 'Banner';
hulk.age = 40;
hulk.address.city = 'Cleveland, Ohio';
hulk.address.postalCode = '44101, 44115';

console.log({ironman});
console.log({spiderman});
console.log({hulk});