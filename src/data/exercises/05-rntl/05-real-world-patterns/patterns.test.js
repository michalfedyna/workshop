import { render, screen, fireEvent } from '@testing-library/react-native';
import { Header } from './Header';

describe('Header', () => {
  describe('when logged out', () => {
    it('shows login button', () => {
      render(<Header isLoggedIn={false} onLogin={jest.fn()} onLogout={jest.fn()} />);

      expect(screen.getByText('Log In')).toBeTruthy();
      expect(screen.queryByText('Log Out')).toBeNull();
    });

    it('calls onLogin when login button is pressed', () => {
      const onLogin = jest.fn();
      render(<Header isLoggedIn={false} onLogin={onLogin} onLogout={jest.fn()} />);

      fireEvent.press(screen.getByText('Log In'));

      expect(onLogin).toHaveBeenCalledTimes(1);
    });
  });

  describe('when logged in', () => {
    it('shows welcome message and logout button', () => {
      render(
        <Header isLoggedIn={true} userName="Alice" onLogin={jest.fn()} onLogout={jest.fn()} />,
      );

      expect(screen.getByText('Welcome, Alice!')).toBeTruthy();
      expect(screen.getByText('Log Out')).toBeTruthy();
      expect(screen.queryByText('Log In')).toBeNull();
    });

    it('calls onLogout when logout button is pressed', () => {
      const onLogout = jest.fn();
      render(<Header isLoggedIn={true} userName="Alice" onLogin={jest.fn()} onLogout={onLogout} />);

      fireEvent.press(screen.getByText('Log Out'));

      expect(onLogout).toHaveBeenCalledTimes(1);
    });
  });
});

// TODO: Experiment!
// - Create a custom render function that wraps with providers
// - Add a theme context and test dark/light mode
// - Write a snapshot test and compare the output
