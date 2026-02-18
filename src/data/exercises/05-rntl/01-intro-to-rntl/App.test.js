import { render, screen } from '@testing-library/react-native';
import { Greeting } from './Greeting';

describe('Greeting', () => {
  it('displays greeting with name', () => {
    render(<Greeting name="Alice" />);

    expect(screen.getByText('Hello, Alice!')).toBeTruthy();
  });

  it('displays greeting with different name', () => {
    render(<Greeting name="Bob" />);

    expect(screen.getByText('Hello, Bob!')).toBeTruthy();
  });

  // TODO: Experiment!
  // - Add a test for when name is empty
  // - Test that the component renders a View container
  // - Add a subtitle prop and test it
});
