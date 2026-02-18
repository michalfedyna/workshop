import { render, screen, fireEvent } from '@testing-library/react-native';
import { Counter } from './Counter';

describe('Counter', () => {
  it('starts at zero', () => {
    render(<Counter />);

    expect(screen.getByText('Count: 0')).toBeTruthy();
  });

  it('increments on press', () => {
    render(<Counter />);

    fireEvent.press(screen.getByRole('button', { name: 'Increment' }));

    expect(screen.getByText('Count: 1')).toBeTruthy();
  });

  it('increments multiple times', () => {
    render(<Counter />);

    const button = screen.getByRole('button', { name: 'Increment' });
    fireEvent.press(button);
    fireEvent.press(button);
    fireEvent.press(button);

    expect(screen.getByText('Count: 3')).toBeTruthy();
  });

  it('resets to zero', () => {
    render(<Counter />);

    fireEvent.press(screen.getByRole('button', { name: 'Increment' }));
    fireEvent.press(screen.getByRole('button', { name: 'Increment' }));
    fireEvent.press(screen.getByRole('button', { name: 'Reset' }));

    expect(screen.getByText('Count: 0')).toBeTruthy();
  });
});

// TODO: Experiment!
// - Add a Decrement button and test it
// - Test a text input with fireEvent.changeText()
// - Add a form submission test using jest.fn() for the onSubmit prop
