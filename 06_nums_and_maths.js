const score = (400)
//console.log(score);

const balance = new Number(100)
//console.log(balance);

console.log(score.toString().length);
//console.log(balance.toString().length);

console.log(score.toFixed(2));
//console.log(balance.toFixed(2));

const otherNumber =1231.933
//console.log(otherNumber.toPrecision(3));

const hundred = 1000000
//console.log(hundred.toLocaleString("en-IN"));

//***************************//MATHS//******************* */

console.log(Math);
console.log(Math.abs(-5));
console.log(Math.ceil(4.3));
console.log(Math.floor(4.3));
console.log(Math.round(4.3));
console.log(Math.max(1,2,3,4,5));
console.log(Math.min(1,2,3,4,5));
console.log(Math.random());
console.log((Math.random()*10)+1);
console.log(Math.floor((Math.random()*10)+1));


const min = 10
const max = 20

console.log(Math.floor(Math.random()*(max-min+1)+min));