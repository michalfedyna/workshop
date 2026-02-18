import { render, screen } from '@testing-library/react-native';
import { ProfileCard } from './ProfileCard';

describe('ProfileCard queries', () => {
  const onEdit = jest.fn();

  beforeEach(() => {
    render(<ProfileCard name="Alice" email="alice@example.com" onEdit={onEdit} />);
  });

  it('finds heading by role', () => {
    expect(screen.getByRole('header', { name: 'Alice' })).toBeTruthy();
  });

  it('finds text content', () => {
    expect(screen.getByText('alice@example.com')).toBeTruthy();
  });

  it('finds input by placeholder', () => {
    expect(screen.getByPlaceholderText('Search...')).toBeTruthy();
  });

  it('finds button by role', () => {
    expect(screen.getByRole('button', { name: 'Edit Profile' })).toBeTruthy();
  });

  it('finds element by testID', () => {
    expect(screen.getByTestId('profile-card')).toBeTruthy();
  });

  it('uses queryBy for elements that might not exist', () => {
    expect(screen.queryByText('Non-existent')).toBeNull();
  });
});

// TODO: Experiment!
// - Use getAllBy to find multiple elements
// - Use regex with getByText for partial matching
// - Add a conditional element and test with queryBy
