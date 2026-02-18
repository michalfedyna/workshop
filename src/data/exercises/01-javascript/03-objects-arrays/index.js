// Objects and Arrays
// Practice object manipulation and array methods.

// 1. Objects
const user = {
  name: 'Alice',
  age: 30,
  address: {
    city: 'Portland',
    state: 'OR',
  },
};

console.log('User:', user.name);
console.log('City:', user.address.city);
console.log('Keys:', Object.keys(user));

// 2. Array methods
const numbers = [1, 2, 3, 4, 5];

const doubled = numbers.map((n) => n * 2);
const evens = numbers.filter((n) => n % 2 === 0);
const sum = numbers.reduce((acc, n) => acc + n, 0);
const found = numbers.find((n) => n > 3);

console.log('\nOriginal:', numbers);
console.log('Doubled:', doubled);
console.log('Evens:', evens);
console.log('Sum:', sum);
console.log('First > 3:', found);

// 3. Chaining methods
const users = [
  { name: 'Alice', age: 30, active: true },
  { name: 'Bob', age: 25, active: false },
  { name: 'Charlie', age: 35, active: true },
];

const activeNames = users.filter((u) => u.active).map((u) => u.name);

console.log('\nActive users:', activeNames);

// TODO: Experiment!
// - Use .reduce() to group users by their active status
// - Chain .filter() and .map() to get names of users over 28
