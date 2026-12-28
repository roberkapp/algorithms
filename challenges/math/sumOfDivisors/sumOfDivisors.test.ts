import {expect, test} from '@jest/globals';
import { sumOfDivisors } from './sumOfDivisors';

test('Given a positive integer: 6 should return a sum of divisors: 12', () => expect(sumOfDivisors(6)).toBe(12));

test('Given a positive integer: 13 should return a sum of divisors: 14', () => expect(sumOfDivisors(13)).toBe(14));

test('Given a positive integer: 54 should return a sum of divisors: 806', () => expect(sumOfDivisors(549)).toBe(806));

test('Given a positive integer: 9348 should return a sum of divisors: 23520', () => expect(sumOfDivisors(9348)).toBe(23520));
