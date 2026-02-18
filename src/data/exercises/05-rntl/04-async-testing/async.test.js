import { render, screen, waitForElementToBeRemoved } from '@testing-library/react-native';
import { UserProfile } from './UserProfile';
import { fetchUser } from './api';

jest.mock('./api');

describe('UserProfile', () => {
  it('shows loading state initially', () => {
    fetchUser.mockReturnValue(new Promise(() => {})); // never resolves
    render(<UserProfile userId={1} />);

    expect(screen.getByText('Loading...')).toBeTruthy();
  });

  it('displays user data after loading', async () => {
    fetchUser.mockResolvedValueOnce({
      id: 1,
      name: 'Alice',
      email: 'alice@example.com',
    });

    render(<UserProfile userId={1} />);

    await screen.findByText('Alice');

    expect(screen.getByText('alice@example.com')).toBeTruthy();
    expect(fetchUser).toHaveBeenCalledWith(1);
  });

  it('displays error on API failure', async () => {
    fetchUser.mockRejectedValueOnce(new Error('Network error'));

    render(<UserProfile userId={1} />);

    await screen.findByText('Something went wrong');
    expect(screen.queryByText('Alice')).toBeNull();
  });
});

// TODO: Experiment!
// - Use waitForElementToBeRemoved to wait for the loading spinner to disappear
// - Test with different userId values
// - Add a retry button and test the reload flow
