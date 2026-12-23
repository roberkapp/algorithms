import {expect, test} from '@jest/globals';
import { purgeMostFrequent } from './purgeMostFrequent';

test('Given an array: [1,2,2,3] should return a cleaned array: [1,3]', () => {
    expect(purgeMostFrequent([1,2,2,3])).toEqual([1,3]);
});

test('Given an array: ["a","b","d","b","c","d","c","d","c","d"] should return a cleaned array: ["a", "b", "b", "c", "c", "c"]', () => {
    expect(purgeMostFrequent(["a", "b", "d", "b", "c", "d", "c", "d", "c", "d"])).toEqual(["a", "b", "b", "c", "c", "c"]);
});

test('Given an array: ["red", "blue", "green", "red", "blue", "green", "blue"] should return a cleaned array: ["red", "green", "red", "green"]', () => {
    expect(purgeMostFrequent(["red", "blue", "green", "red", "blue", "green", "blue"])).toEqual(["red", "green", "red", "green"]);
});