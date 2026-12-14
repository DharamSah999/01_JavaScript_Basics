const name = "Bhagya"
const repoCount = 50

console.log(`My name is ${name}. My repo cooount is ${repoCount}`);

const gameName = new String("bn-sah-com") // String is an Object
// console.log(gameName.__proto__); 

console.log(gameName.length);
// console.log(gameName.charAt(3)); // index number of characters
// console.log(gameName.indexOf("a")); // index number of characters


const newString = gameName.substring(0,4) // Last number doesnot count of "substring(start, end)"
console.log(newString);

const anotherString = gameName.slice(-6, 4)
console.log(anotherString);

const newStringOne = "      bhagyasah       "
console.log(newStringOne);
console.log(newStringOne.trim());

const url = "https://bnsah.com/bhagya%20sah"
console.log(url.replace("%20","_"));
console.log(url.includes("bnsah")); // return true or false

console.log(gameName.split("-")); // return array
