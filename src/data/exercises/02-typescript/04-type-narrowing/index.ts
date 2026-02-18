// Type Narrowing and Guards
// Practice safely handling union types.

// 1. typeof guard
function format(value: string | number): string {
  if (typeof value === 'string') {
    return value.toUpperCase();
  }
  return value.toFixed(2);
}

console.log('format("hello"):', format('hello'));
console.log('format(3.14159):', format(3.14159));

// 2. instanceof guard
function logError(error: Error | string) {
  if (error instanceof Error) {
    console.log('Error object:', error.message);
  } else {
    console.log('Error string:', error);
  }
}

logError(new Error('Something broke'));
logError('Simple error message');

// 3. Discriminated union
interface Success {
  status: 'success';
  data: string;
}

interface ErrorResult {
  status: 'error';
  message: string;
}

type Result = Success | ErrorResult;

function handleResult(result: Result) {
  switch (result.status) {
    case 'success':
      console.log('\nSuccess:', result.data);
      break;
    case 'error':
      console.log('\nError:', result.message);
      break;
  }
}

handleResult({ status: 'success', data: 'User created' });
handleResult({ status: 'error', message: 'Validation failed' });

// 4. Custom type guard
interface Fish {
  swim(): void;
}
interface Bird {
  fly(): void;
}

function isFish(pet: Fish | Bird): pet is Fish {
  return (pet as Fish).swim !== undefined;
}

const pet: Fish | Bird = { swim: () => console.log('Swimming!') };
if (isFish(pet)) {
  pet.swim();
}

// TODO: Experiment!
// - Create a discriminated union for API states: loading, success, error
// - Write a custom type guard for checking if a value is a non-empty string
