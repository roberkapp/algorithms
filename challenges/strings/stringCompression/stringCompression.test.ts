import {expect, test} from '@jest/globals';
import { compressString } from './stringCompression';


test('Given the sentence: "yes yes yes please" should return: "yes(3) please"', () => {
    expect(compressString('yes yes yes please')).toBe('yes(3) please');
});

test('Given the sentence: "one one three and to the the the the" should return: "one(2) three and to the(4)"', () => {
    expect(compressString('one one three and to the the the the')).toBe('one(2) three and to the(4)');
});