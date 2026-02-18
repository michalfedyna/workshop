// Destructuring and Spread
// Practice unpacking values and combining data structures.

// 1. Object destructuring
const user = { name: 'Alice', age: 30, role: 'admin' };
const { name, age, role } = user;
console.log('Name:', name, '| Age:', age, '| Role:', role);

// 2. Renaming and defaults
const { name: userName, country = 'US' } = user;
console.log('userName:', userName, '| country:', country);

// 3. Array destructuring
const colors = ['red', 'green', 'blue'];
const [first, second, third] = colors;
console.log('\nColors:', first, second, third);

// Skip elements
const [, , blue] = colors;
console.log('Blue:', blue);

// 4. Spread operator
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combined = [...arr1, ...arr2];
console.log('\nCombined:', combined);

const defaults = { theme: 'light', lang: 'en' };
const userPrefs = { theme: 'dark' };
const settings = { ...defaults, ...userPrefs };
console.log('Settings:', settings);

// 5. Rest parameters
const { name: n, ...rest } = user;
console.log('\nRest:', rest);

const [head, ...tail] = [1, 2, 3, 4, 5];
console.log('Head:', head, '| Tail:', tail);

// TODO: Experiment!
// - Destructure nested objects (e.g., response.data.user)
// - Use spread to create a shallow copy of an object and modify one property
