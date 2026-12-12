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

console.log(typeof myName);
