/* describe("dummy specs", () => {
  it("should pass spec", () => {
    // Arrange

    // Act

    // Assert
    expect(true).toBeTruthy();
  });
}); */


import { describe, it, expect } from 'vitest';

describe('Dummy Test', () => {
  it('works correctly', () => {
    expect(1 + 1).toBe(2);
  });
});