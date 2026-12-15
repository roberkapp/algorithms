import {expect, test} from '@jest/globals';
import { toRoman } from './toRoman';

test('Given the number 18 should return "XVIII"', () => {
    expect(toRoman(18)).toEqual('XVIII');
});

test('Given the number 19 should return "XIX"', () => {
    expect(toRoman(19)).toEqual('XIX');
});

test('Given the number 1464 should return "MCDLXIV"', () => {
    expect(toRoman(1464)).toEqual('MCDLXIV');
});

test('Given the number 2025 should return "MMXXV"', () => {
    expect(toRoman(2025)).toEqual('MMXXV');
});

test('Given the number 3999 should return "MMMCMXCIX"', () => {
    expect(toRoman(3999)).toEqual('MMMCMXCIX');
});