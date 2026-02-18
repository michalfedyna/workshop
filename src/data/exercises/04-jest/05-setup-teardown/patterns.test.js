const { UserDb, isEven } = require('./userDb');

describe('UserDb', () => {
  let db;

  beforeAll(() => {
    db = new UserDb();
    db.connect();
  });

  afterAll(() => {
    db.disconnect();
  });

  beforeEach(() => {
    db.clear();
  });

  describe('createUser', () => {
    it('creates a user with an id', () => {
      const user = db.createUser({ name: 'Alice', email: 'alice@example.com' });
      expect(user.id).toBeDefined();
      expect(user.name).toBe('Alice');
    });

    it('assigns incrementing ids', () => {
      const user1 = db.createUser({ name: 'Alice', email: 'a@test.com' });
      const user2 = db.createUser({ name: 'Bob', email: 'b@test.com' });
      expect(user2.id).toBe(user1.id + 1);
    });
  });

  describe('findById', () => {
    it('finds an existing user', () => {
      const created = db.createUser({ name: 'Alice', email: 'a@test.com' });
      const found = db.findById(created.id);
      expect(found).toEqual(created);
    });

    it('returns null for non-existent user', () => {
      expect(db.findById(999)).toBeNull();
    });
  });

  describe('deleteUser', () => {
    it('deletes an existing user', () => {
      const user = db.createUser({ name: 'Alice', email: 'a@test.com' });
      db.deleteUser(user.id);
      expect(db.findById(user.id)).toBeNull();
    });

    it('throws on non-existent user', () => {
      expect(() => db.deleteUser(999)).toThrow('User not found');
    });
  });
});

// Parameterized tests with it.each
describe('isEven', () => {
  it.each([
    [2, true],
    [3, false],
    [0, true],
    [-4, true],
    [-7, false],
  ])('isEven(%i) returns %s', (input, expected) => {
    expect(isEven(input)).toBe(expected);
  });
});

// TODO: Experiment!
// - Add a test factory function for creating test users
// - Use describe.skip() to skip a group of tests
// - Add .only to focus on a single test while debugging
