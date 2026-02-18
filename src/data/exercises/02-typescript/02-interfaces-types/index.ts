// Interfaces and Type Aliases
// Practice defining custom types for objects.

// 1. Interface
interface User {
  id: number;
  name: string;
  email: string;
  role?: string;
}

function createUser(user: User): void {
  console.log(`Created user: ${user.name} (${user.email})`);
}

createUser({ id: 1, name: 'Alice', email: 'alice@example.com' });

// 2. Extending interfaces
interface Animal {
  name: string;
  sound(): string;
}

interface Dog extends Animal {
  breed: string;
}

const dog: Dog = {
  name: 'Rex',
  breed: 'Labrador',
  sound: () => 'Woof!',
};

console.log(`${dog.name} (${dog.breed}) says ${dog.sound()}`);

// 3. Type aliases
type ID = string | number;
type Status = 'active' | 'inactive' | 'pending';
type Point = { x: number; y: number };

const point: Point = { x: 10, y: 20 };
console.log('\nPoint:', point);

// 4. Intersection types
type HasName = { name: string };
type HasAge = { age: number };
type Person = HasName & HasAge;

const person: Person = { name: 'Alice', age: 30 };
console.log('Person:', person);

// TODO: Experiment!
// - Create an interface for a BlogPost with title, content, author (User), and tags
// - Extend the User interface with an AdminUser that has a permissions array
