import { getSurCharge, cartQuantity, splitDist } from './utilityFunctions';

describe('getSurCharge', () => {
  test('returns 0 for cart value >= 100', () => {
    expect(getSurCharge(100, 5)).toBe(0);
    expect(getSurCharge(150, 3)).toBe(0);
  });

  test('returns base fee + difference for cart value < 10', () => {
    expect(getSurCharge(5, 3)).toBe(2 + 5); // BASE_FEE + (10 - 5)
    expect(getSurCharge(8, 2)).toBe(2 + 2);
  });

  test('returns base fee for cart value < 10 and exactly 4 items', () => {
    expect(getSurCharge(5, 4)).toBe(2);
  });

  test('returns base fee for cart value >= 10', () => {
    expect(getSurCharge(10, 5)).toBe(2);
    expect(getSurCharge(15, 3)).toBe(2);
  });
});

describe('cartQuantity', () => {
  test('returns 0 for 4 or fewer items', () => {
    expect(cartQuantity(4)).toBe(0);
    expect(cartQuantity(3)).toBe(0);
  });

  test('adds 0.5 per item over 4', () => {
    expect(cartQuantity(5)).toBe(0.5);
    expect(cartQuantity(6)).toBe(0.5 * 2);
  });

  test('adds bulk fee for more than 12 items', () => {
    expect(cartQuantity(13)).toBe(0.5 * 9 + 1.2);
  });
});

describe('splitDist', () => {
  test('returns 0 for cart value >= 100', () => {
    expect(splitDist(500, 100, 5)).toBe(0);
    expect(splitDist(1500, 150, 3)).toBe(0);
  });

  test('returns base fee for distance <= 1000', () => {
    expect(splitDist(500, 15, 3)).toBe(2); // getSurCharge returns 2
    expect(splitDist(1000, 20, 4)).toBe(2);
  });

  test('adds extra fee for distance > 1000', () => {
    // For distance 1500: extra 500, so +1
    expect(splitDist(1500, 15, 3)).toBe(3); // 2 + 1
    // For distance 2000: extra 1000, so +2
    expect(splitDist(2000, 15, 3)).toBe(4);
  });

  test('caps at max delivery fee', () => {
    // Large distance should cap at 15
    expect(splitDist(10000, 15, 3)).toBe(15);
  });

  test('includes item fees', () => {
    // For 6 items: +1 (0.5*2)
    expect(splitDist(500, 15, 6)).toBe(3);
  });
});
