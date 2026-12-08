import {expect, test} from '@jest/globals';
import { convertToKgs } from './poundsToKilograms';

test('Given 1 pound should return: "1 pound equals 0.45 kilograms."', () => {
    expect(convertToKgs(1)).toEqual("1 pound equals 0.45 kilograms.");
});

test('Given 0 pounds should return: "0 pounds equals 0.00 kilograms."', () => {
    expect(convertToKgs(0)).toEqual("0 pounds equals 0.00 kilograms.");
});

test('Given 100 pounds should return: "100 pounds equals 45.36 kilograms."', () => {
    expect(convertToKgs(100)).toEqual("100 pounds equals 45.36 kilograms.");
});

test('Given 2.20462 pounds should return: "2.20462 pounds equals 1.00 kilogram."', () => {
    expect(convertToKgs(2.20462)).toEqual("2.20462 pounds equals 1.00 kilogram.");
});