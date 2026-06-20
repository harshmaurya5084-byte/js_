// primitive data types

// 7 types = string ,Number ,boolean ,undefined ,symbol, bigInt

 

//JavaScript is a dynamic programming language.

//Why JavaScript is Dynamic?

//In JavaScript:

//Variable types are decided at runtime.
//You do not need to declare data types explicitly.




// reference (non-primitive)

// Array, Objects, Functions


//******************************** memory

// stack(primitive) vs heap(reference-non-primitive)

let myName = "John"; // stored in stack

let  anotherName = myName; // stored in stack

anotherName = "Doe"; // stored in stack  


anotherName = "Harsh"; // stored in stack

console.log(myName); // John

console.log(anotherName); // Harsh

let userone = {

     email: "user@google.com",
     upi: "user@okicici"    
}
let usertwo = userone; // stored in heap

usertwo.email = "harsh@google.com"; // stored in heap

console.log(userone.email); //
console.log(usertwo.email); //