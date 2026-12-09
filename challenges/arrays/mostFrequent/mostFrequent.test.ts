import {expect, test} from '@jest/globals';
import { mostFrequent } from './mostFrequent';

test('Given the array: ["a", "b", "a", "c"] should return "a"' , () => {
    expect(mostFrequent(['a','b','a','c'])).toEqual('a');
});

test('Given the array: [2, 3, 5, 2, 6, 3, 2, 7, 2, 9] should return 2' , () => {
    expect(mostFrequent([2, 3, 5, 2, 6, 3, 2, 7, 2, 9])).toEqual(2);
});

test('Given the array: [true, false, "false", "true", false] should return false' , () => {
    expect(mostFrequent([true, false, "false", "true", false])).toEqual(false);
});

test('Given the array: [40, 20, 70, 30, 10, 40, 10, 50, 40, 60] should return 40' , () => {
    expect(mostFrequent([40, 20, 70, 30, 10, 40, 10, 50, 40, 60])).toEqual(40);
});