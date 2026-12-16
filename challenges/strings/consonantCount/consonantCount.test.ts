import {expect, test} from '@jest/globals';
import { consonantCount } from './consonantCount';

test('Given the text: "helloworld" and a target of 7 consonants should return true', () => {
    expect(consonantCount('helloworld', 7)).toBeTruthy();
});

test('Given the text: "eieou" and a target of 5 consonants should return false', () => {
    expect(consonantCount('eieou', 5)).toBeFalsy();
});

test('Given the text: "Th3 Qu!ck Br0wn F0x Jump5 0ver Th3 L@zy D0g." and a target of 23 consonants should return false', () => {
    expect(consonantCount('Th3 Qu!ck Br0wn F0x Jump5 0ver Th3 L@zy D0g.', 23)).toBeTruthy();
});