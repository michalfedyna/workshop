function createUser(name, age, role = 'user') {
  return { name, age, role };
}

function throwIfEmpty(value) {
  if (!value) {
    throw new Error('Value cannot be empty');
  }
  return value;
}

module.exports = { createUser, throwIfEmpty };
