import { describe, test, expect } from 'vitest'
import { Klotilde } from './index.js';

describe('Klotilde', () => {
  test('should generate ID with current date by default', () => {
    const k = new Klotilde();
    const { date: decodedDate } = Klotilde.decode(k.value);
    const now = new Date();

    // Expect dates to be very close (within 1 second)
    expect(Math.abs(decodedDate.getTime() - now.getTime())).toBeLessThan(1000);
  });

  test('should generate ID with a specific date', () => {
    const specificDate = new Date('2025-01-01T12:00:00Z');
    const k = new Klotilde(specificDate);
    const { date: decodedDate } = Klotilde.decode(k.value);

    expect(decodedDate.getTime()).toBe(specificDate.getTime());
  });

  test('should decode consistently across multiple generations', () => {
    const specificDate = new Date('2024-12-25T10:30:45.123Z');

    for (let i = 0; i < 100; i++) {
      const k = new Klotilde(specificDate);
      const { date: decodedDate } = Klotilde.decode(k.value);
      // The random tail should not affect the decoded date
      expect(decodedDate.getTime()).toBe(specificDate.getTime());
    }
  });

  test('should handle recent dates correctly', () => {
    const now = new Date();
    const k = new Klotilde(now);
    const { date: decodedDate } = Klotilde.decode(k.value);

    expect(decodedDate.toISOString()).toBe(now.toISOString());
  });

  test('should not have collisions for 100 IDs generated at the same time', () => {
    const specificDate = new Date();
    const ids = new Set<string>();
    const count = 100;

    for (let i = 0; i < count; i++) {
      const k = new Klotilde(specificDate);
      ids.add(k.value);
    }

    expect(ids.size).toBe(count);
  });

  test('should generate identical IDs when provided with the same date and random component', () => {
    const specificDate = new Date('2025-05-20T15:00:00Z');
    const random = '1234567890';

    const k1 = new Klotilde(specificDate, random);
    const k2 = new Klotilde(specificDate, random);

    expect(k1.value).toBe(k2.value);
  });

  test('should recover the identical random component when decoding', () => {
    const specificDate = new Date();
    const random = '9876543210';

    const k = new Klotilde(specificDate, random);
    const decoded = Klotilde.decode(k.value);

    expect(decoded.random).toBe(random);
    expect(decoded.date.getTime()).toBe(specificDate.getTime());
  });
});