const { fetchUser } = require('./api');
const { getUserName, getUserEmail } = require('./userService');

jest.mock('./api');

describe('getUserName', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('returns the user name', async () => {
    fetchUser.mockResolvedValue({ id: 1, name: 'Alice', email: 'alice@example.com' });

    const name = await getUserName(1);

    expect(name).toBe('Alice');
    expect(fetchUser).toHaveBeenCalledWith(1);
  });

  it('returns the user email', async () => {
    fetchUser.mockResolvedValue({ id: 1, name: 'Alice', email: 'alice@example.com' });

    const email = await getUserEmail(1);

    expect(email).toBe('alice@example.com');
  });
});

// TODO: Experiment!
// - Mock fetchUser to reject and test error handling
// - Use jest.spyOn() on console.log to verify logging
// - Try using mockReturnValueOnce for different responses per call
