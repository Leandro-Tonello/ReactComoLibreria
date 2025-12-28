function greet (name: string): string { // : string indica el tipo de dato que retorna la función
  return `Hello, ${name}!`;
}

const mensage = greet('Goku');
console.log(mensage);

const greet2 = (name: string) => `Hello, ${name}!`;

const mensage2 = greet2('Vegeta');  
console.log(mensage2);

interface User {
  uid: string;
  username: string;
}

function getUser(): User {  
  return {
    uid: 'ABC123',
    username: 'El_Papi1502'
  }
};   

const getuser2 = () => ({  
    uid: 'ABC123',
    username: 'El_Papi1502'
  });

const getUser3 = (): User => ({  
    uid: 'ABC123',
    username: 'El_Papi1502'
  });

const user = getUser();
console.log({user});

const user2 = getuser2();
console.log({user2});

const user3 = getUser3();
console.log({user3});

const myNumbers : number[] = [1,2,3,4,5];

// función anonima
myNumbers.forEach(function (value) {
  console.log({value});
});

//función flecha
myNumbers.forEach( (value) => console.log({value}))   ;
