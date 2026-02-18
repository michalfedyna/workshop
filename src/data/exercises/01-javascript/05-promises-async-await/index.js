// Promises and Async/Await
// Practice creating and consuming promises.

// 1. Basic Promise
const promise = new Promise((resolve, reject) => {
  const success = true;
  setTimeout(() => {
    if (success) {
      resolve('Data loaded!');
    } else {
      reject(new Error('Something went wrong'));
    }
  }, 100);
});

promise
  .then((data) => console.log('Resolved:', data))
  .catch((err) => console.error('Rejected:', err.message));

// 2. Async/Await
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchData() {
  console.log('\nFetching data...');
  await delay(200);
  console.log('Data received!');
  return { id: 1, name: 'Alice' };
}

// 3. Error handling with try/catch
async function fetchWithError() {
  try {
    await delay(100);
    throw new Error('Network error');
  } catch (err) {
    console.log('Caught error:', err.message);
  }
}

// 4. Promise.all
async function fetchMultiple() {
  const [a, b, c] = await Promise.all([
    delay(100).then(() => 'Result A'),
    delay(150).then(() => 'Result B'),
    delay(200).then(() => 'Result C'),
  ]);
  console.log('\nParallel results:', a, b, c);
}

// Run the examples
async function main() {
  const data = await fetchData();
  console.log('User:', data);

  await fetchWithError();
  await fetchMultiple();
}

main();

// TODO: Experiment!
// - Create a function that retries a failed promise up to 3 times
// - Use Promise.race() to implement a timeout
