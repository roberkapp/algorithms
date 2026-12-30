import {expect, test} from '@jest/globals';
import { sumTheString } from './sumTheString';

test('Given the string: "3apples2bananas" should return 5', () => expect(sumTheString('3apples2bananas')).toBe(5));

test('Given the string: "10cats5dogs2birds" should return 17', () => expect(sumTheString('10cats5dogs2birds')).toBe(17));

test('Given the string: "125344" should return 125344', () => expect(sumTheString('125344')).toBe(125344));

test('Given the string: "a1b20c300" should return 321', () => expect(sumTheString('a1b20c300')).toBe(321));
