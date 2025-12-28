const characterNNames = [ 'Goku', 'Vegeta', 'Trunks' ];

const [p1, p2, p3] = characterNNames; // destructuring

console.log( {p1, p2, p3} ); // { p1: 'Goku', p2: 'Vegeta', p3: 'Trunks' }

const [, , trunks] = characterNNames; // omitir valores en destructuring
console.log( {trunks} ); // { trunks: 'Trunks' }
//-------------------------------------------------------------------------

const returnArrayFn = () => {
    return [ 'ABC', 123 ] as const; // as const para que los tipos sean literales
}

const [ letters, numbers ] = returnArrayFn(); // destructuring del array retornado por la funcion
console.log( {letters, numbers} ); // { letters: 'ABC', numbers: 123 }
console.log( letters + 100 ); // ABC100
console.log( numbers + 100 ); // 223

//------------------------------------------

//Tarea
function useState(string: string) {
  return [ string, (string: string) => { console.log(string); } ] as const; }

const [ name, setName ] = useState('Goku');
console.log(name); // { name: 'Goku' }
setName('Vegeta'); // Vegeta    