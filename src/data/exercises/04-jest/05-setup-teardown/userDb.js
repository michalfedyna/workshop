// Simple in-memory "database" for testing
class UserDb {
  constructor() {
    this.users = [];
    this.nextId = 1;
  }

  connect() {
    this.connected = true;
  }

  disconnect() {
    this.connected = false;
  }

  clear() {
    this.users = [];
    this.nextId = 1;
  }

  createUser({ name, email }) {
    const user = { id: this.nextId++, name, email };
    this.users.push(user);
    return user;
  }

  findById(id) {
    return this.users.find((u) => u.id === id) || null;
  }

  deleteUser(id) {
    const index = this.users.findIndex((u) => u.id === id);
    if (index === -1) throw new Error('User not found');
    this.users.splice(index, 1);
  }
}

function isEven(n) {
  return n % 2 === 0;
}

module.exports = { UserDb, isEven };
