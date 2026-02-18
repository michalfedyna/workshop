// Generics
// Practice writing reusable, type-safe generic code.

// 1. Generic function
function first<T>(arr: T[]): T | undefined {
  return arr[0];
}

const num = first([1, 2, 3]);
const str = first(['a', 'b', 'c']);

console.log('First number:', num);
console.log('First string:', str);

// 2. Multiple type parameters
function pair<A, B>(a: A, b: B): [A, B] {
  return [a, b];
}

const result = pair('hello', 42);
console.log('Pair:', result);

// 3. Generic interface
interface ApiResponse<T> {
  data: T;
  status: number;
  message: string;
}

const response: ApiResponse<{ name: string }> = {
  data: { name: 'Alice' },
  status: 200,
  message: 'OK',
};

console.log('\nAPI Response:', response);

// 4. Generic constraint
function getLength<T extends { length: number }>(item: T): number {
  return item.length;
}

console.log('Length of "hello":', getLength('hello'));
console.log('Length of [1,2,3]:', getLength([1, 2, 3]));

// 5. keyof constraint
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const user = { name: 'Alice', age: 30 };
console.log('\ngetProperty(user, "name"):', getProperty(user, 'name'));

// TODO: Experiment!
// - Create a generic Stack<T> class with push, pop, and peek methods
// - Create a generic Map/Dictionary type
