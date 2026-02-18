// Type Annotations and Inference
// Practice adding type annotations to variables and functions.

// 1. Variable annotations
let name: string = 'Alice';
let age: number = 30;
let isActive: boolean = true;
let scores: number[] = [95, 87, 92];

console.log('Name:', name, '| Age:', age);

// 2. Type inference — TypeScript infers the types
let inferredName = 'Bob'; // inferred as string
let inferredAge = 25; // inferred as number

// 3. Function types
function greet(name: string): string {
  return `Hello, ${name}!`;
}

const add = (a: number, b: number): number => a + b;

console.log(greet('Alice'));
console.log('add(2, 3):', add(2, 3));

// 4. Optional and default parameters
function log(message: string, userId?: string): void {
  console.log(userId ? `[${userId}] ${message}` : message);
}

log('Hello');
log('Hello', 'user-123');

// 5. Union types
let id: string | number = 'abc';
id = 123;

function format(value: string | number): string {
  return String(value);
}

console.log('\nformat(42):', format(42));
console.log('format("hello"):', format('hello'));

// TODO: Experiment!
// - Try assigning a string to a number variable — what error do you get?
// - Create a function with object parameter types
// - Use union types for a function that accepts string or number
