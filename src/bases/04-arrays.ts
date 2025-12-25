const myarray:number[] = [1,2,3,4,5];

const myarray2 = structuredClone(myarray);  
myarray2.push(6);

console.log({myarray});
console.log({myarray2});    
