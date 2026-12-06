import {expect, test} from '@jest/globals';
import { convertToKM } from './milesToKilometers';

test('Given 1 mile should return 1.61 KMs', () => {
    expect(convertToKM(1)).toEqual(1.61)
});

test('Given 21 miles should return 33.8 KMs', () => {
    expect(convertToKM(21)).toEqual(33.8)
});

test('Given 3.5 miles should return 5.63 KMs', () => {
    expect(convertToKM(3.5)).toEqual(5.63)
});

test('Given 0 miles should return 0 KMs', () => {
    expect(convertToKM(0)).toEqual(0)
});