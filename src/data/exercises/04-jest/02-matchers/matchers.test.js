const { createUser, throwIfEmpty } = require('./matchers');

describe('createUser', () => {
  it('creates a user with the given name and age', () => {
    const user = createUser('Alice', 30);
    expect(user).toEqual({ name: 'Alice', age: 30, role: 'user' });
  });

  it('has the correct name property', () => {
    const user = createUser('Bob', 25);
    expect(user).toHaveProperty('name', 'Bob');
  });

  it('defaults role to "user"', () => {
    const user = createUser('Alice', 30);
    expect(user.role).toBe('user');
  });

  it('accepts a custom role', () => {
    const admin = createUser('Alice', 30, 'admin');
    expect(admin.role).toBe('admin');
  });
});

describe('throwIfEmpty', () => {
  it('returns the value if not empty', () => {
    expect(throwIfEmpty('hello')).toBe('hello');
  });

  it('throws on empty string', () => {
    expect(() => throwIfEmpty('')).toThrow('Value cannot be empty');
  });

  it('throws on null', () => {
    expect(() => throwIfEmpty(null)).toThrow();
  });
});

// TODO: Add more tests!
// - Test with .toMatchObject() for partial matching
// - Test number matchers: .toBeGreaterThan(), .toBeLessThan()
// - Use .not to test negations
