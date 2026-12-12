// Primitive Datatypes

// 7 Types : String, Number, Boolean, null, undefined, Symbol, Big Int

const score = 1000
const scoreValue = 100.35

const isLoggedIn = false
const outSideTemp = null
let userEmail;

const id = Symbol("123")
const anotherId = Symbol("123")

// console.log(id === anotherId);

const bigNumber = 3274287466428773476292n



// Refrence (Non Primitive)

// Array, Object, Functions

const marHeros = ["Superman", "Hulk", "Thor"];
let myName = {
    name : "Bhagya",
    age : 26,
    study : "DCOM"
}


const myFunction = function () {
    console.log("Hello World");
}

// console.log(typeof myName);


// ========================================================

// Stack (Primitive) to give the Copy, Heap (Non Primitive) to give original value

let myYtChannelName = "Sikxa"

let anotherName = myYtChannelName;
anotherName = "bnsah"

// console.log(myYtChannelName);
// console.log(anotherName);

let user_one = {
    email : "user@gmail.com",
    name : "bnsah"
}

let user_two = user_one;

user_one.email = "dharm@gmail.com"

console.log(user_one.email);
console.log(user_two.email);