// Functions
// Explore function declarations, expressions, arrow functions, and closures.

// 1. Function declaration
function greet(name) {
  return `Hello, ${name}!`;
}

console.log(greet('Alice'));

// 2. Arrow function
const add = (a, b) => a + b;
const double = (n) => n * 2;

console.log('add(2, 3):', add(2, 3));
console.log('double(5):', double(5));

// 3. Default and rest parameters
function greetWithDefault(name = 'World') {
  return `Hello, ${name}!`;
}

function sum(...numbers) {
  return numbers.reduce((a, b) => a + b, 0);
}

console.log('\ngreetWithDefault():', greetWithDefault());
console.log('sum(1, 2, 3, 4):', sum(1, 2, 3, 4));

// 4. Closure
function createCounter() {
  let count = 0;
  return {
    increment: () => ++count,
    getCount: () => count,
  };
}

const counter = createCounter();
counter.increment();
counter.increment();
console.log('\nCounter:', counter.getCount());

// TODO: Experiment!
// - Create a function that returns a function (closure)
// - Try using an arrow function as a callback in .map() or .filter()
