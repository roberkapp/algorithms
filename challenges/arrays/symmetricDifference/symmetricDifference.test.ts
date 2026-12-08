import {expect, test} from '@jest/globals';
import { symmetricDifference } from './symmetricDifference';

test('Given a first array: [1,2,3] and a second array: [3,4,5] should return [1,2,4,5]', () => {
    expect(symmetricDifference([1,2,3],[3,4,5])).toEqual([1,2,4,5]);
});

test('Given a first array: ["a","b"] and a second array: ["c","b"] should return ["a","c"]', () => {
    expect(symmetricDifference(["a","b"],["c","b"])).toEqual(["a","c"]);
});