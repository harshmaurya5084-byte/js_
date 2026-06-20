const name = "harsh"
const repoCount = 50

//console.log(name +  repoCount + " values");


console.log(`Hello my name is ${name} and I have ${repoCount} repositories`);

 const gameName = new String ('Harsh-Gaming')


// console.log(gameName[0]);
//console.log(gameName.__proto__);

//console.log(gameName.length);
console.log(gameName.toUpperCase());
console.log(gameName.charAt('3'));

const newString = gameName.substring(0,3);
console.log(newString);

const anotherString =  gameName.slice(-8,4);
console.log(anotherString);

const newStringOne ="     harsh    "
console.log(newStringOne);
console.log(newStringOne.trim());

const url ="https://Harsh.com/harsh%20maurya"
console.log(url.replace('%20', '-'));