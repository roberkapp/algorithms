import {expect, test} from '@jest/globals';
import { countPermutations } from './permutationCount';

test('Given the string: "abb" should return 3 permutations.', () => {
    expect(countPermutations('abb')).toBe(3);
});

test('Given the string: "racecar" should return 630 permutations.', () => {
    expect(countPermutations('racecar')).toBe(630);
});