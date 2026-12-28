let score = true;

console.log(typeof score);
console.log(typeof(score));

let valueInNumber = Number(score);

console.log(typeof valueInNumber);
console.log(valueInNumber);

// true ⇒ 1 false ⇒ 0
// null ⇒ 0 undefined ⇒ nan

let isLoggedIn = "0";

let booleanIsLoggedIn = Boolean(isLoggedIn);

console.log(typeof booleanIsLoggedIn, booleanIsLoggedIn);

// 1=> true, 0 => false
// "" => false
// "abc" => true, "0" => true

let someNumber = 33;

let stringNumber = String(someNumber);

console.log(typeof stringNumber, stringNumber);