const { fetchUser } = require('./fetchUser');

// Mock the global fetch
global.fetch = jest.fn();

beforeEach(() => {
  fetch.mockClear();
});

describe('fetchUser', () => {
  it('fetches user successfully', async () => {
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ id: 1, name: 'Alice' }),
    });

    const user = await fetchUser(1);

    expect(user).toEqual({ id: 1, name: 'Alice' });
    expect(fetch).toHaveBeenCalledWith('/api/users/1');
  });

  it('throws on API error', async () => {
    fetch.mockResolvedValueOnce({ ok: false, status: 404 });

    await expect(fetchUser(999)).rejects.toThrow('User not found');
  });

  it('resolves with user data', async () => {
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ id: 2, name: 'Bob' }),
    });

    await expect(fetchUser(2)).resolves.toEqual({ id: 2, name: 'Bob' });
  });
});

// TODO: Experiment!
// - Test with expect.assertions() to ensure all assertions run
// - Test a callback-style async function using done()
// - Mock fetch to reject (network error) and test the handling
