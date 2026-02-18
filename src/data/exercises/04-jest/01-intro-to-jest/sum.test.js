const sum = require('./sum');

describe('sum', () => {
  it('adds two positive numbers', () => {
    expect(sum(1, 2)).toBe(3);
  });

  it('handles negative numbers', () => {
    expect(sum(-1, -2)).toBe(-3);
  });

  it('adds zero', () => {
    expect(sum(5, 0)).toBe(5);
  });

  // TODO: Add more test cases!
  // - What happens with very large numbers?
  // - What about decimal numbers (0.1 + 0.2)?
  // - What if you pass strings?
});
