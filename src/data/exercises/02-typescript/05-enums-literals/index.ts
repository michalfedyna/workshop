// Enums and Literal Types
// Practice defining sets of named constants.

// 1. String enum
enum Status {
  Active = 'ACTIVE',
  Inactive = 'INACTIVE',
  Pending = 'PENDING',
}

function setStatus(status: Status) {
  console.log(`Status: ${status}`);
}

setStatus(Status.Active);
setStatus(Status.Pending);

// 2. Literal types
type Direction = 'up' | 'down' | 'left' | 'right';
type DiceRoll = 1 | 2 | 3 | 4 | 5 | 6;

function move(direction: Direction) {
  console.log(`Moving ${direction}`);
}

move('up');
move('left');

function roll(): DiceRoll {
  return (Math.floor(Math.random() * 6) + 1) as DiceRoll;
}

console.log('\nDice roll:', roll());

// 3. as const
const COLORS = {
  primary: '#3b82f6',
  secondary: '#64748b',
  danger: '#ef4444',
} as const;

type Color = (typeof COLORS)[keyof typeof COLORS];

function applyColor(color: Color) {
  console.log('Applying color:', color);
}

applyColor(COLORS.primary);

// 4. Enum vs union type comparison
type StatusUnion = 'active' | 'inactive';

// Union types have zero runtime cost
function checkStatus(status: StatusUnion) {
  console.log('\nUnion status:', status);
}

checkStatus('active');

// TODO: Experiment!
// - Create an enum for HTTP methods (GET, POST, PUT, DELETE)
// - Refactor it as a union type — which do you prefer?
// - Use `as const` to create a config object with literal types
