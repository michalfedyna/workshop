// Modules (import/export)
// Practice organizing code with ES modules.

import { add, multiply, PI } from './math.js';

console.log('PI:', PI);
console.log('add(2, 3):', add(2, 3));
console.log('multiply(4, 5):', multiply(4, 5));

// TODO: Experiment!
// - Add a new function to math.js and import it here
// - Try creating a default export
// - Create a barrel export (index.js that re-exports from multiple files)
