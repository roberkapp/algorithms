import {expect, test} from '@jest/globals';
import { pairwise } from './pairwise';

test('Given an array: [2,3,4,6,8] and a target of 10 should return 9', () => {
    expect(pairwise([2,3,4,6,8], 10)).toBe(9);
});

test('Given an array: [4,1,5,2,6,3] and a target of 7 should return 15', () => {
    expect(pairwise([4, 1, 5, 2, 6, 3], 7)).toBe(15);
});

test('Given an array: [7,9,13,19,21,6,3,1,4,8,12,22] and a target of 24 should return 10', () => {
    expect(pairwise([7, 9, 13, 19, 21, 6, 3, 1, 4, 8, 12, 22], 24)).toBe(10);
});