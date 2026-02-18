const { fetchUser } = require('./api');

async function getUserName(id) {
  const user = await fetchUser(id);
  return user.name;
}

async function getUserEmail(id) {
  const user = await fetchUser(id);
  return user.email;
}

module.exports = { getUserName, getUserEmail };
