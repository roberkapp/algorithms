import {test, expect} from '@jest/globals';
import { isPangram } from './isPangram';

test('Given a sentence: "hello" and the letters: "helo" should return true', () => {
    expect(isPangram('hello', 'helo')).toBeTruthy();
});

test('Given a sentence: "hello" and the letters: "hel" should return false', () => {
    expect(isPangram('hello', 'hel')).toBeFalsy();
});

test('Given a sentence: "hello" and the letters: "helow" should return false', () => {
    expect(isPangram('hello', 'helow')).toBeFalsy();
});

test('Given a sentence: "hello world" and the letters: "helowrd" should return true', () => {
    expect(isPangram('hello world', 'helowrd')).toBeTruthy();
});

test('Given a sentence: "Hello World!" and the letters: "helowrd" should return true', () => {
    expect(isPangram('Hello World!', 'helowrd')).toBeTruthy();
});

test('Given a sentence: "Hello World!" and the letters: "heliowrd" should return false', () => {
    expect(isPangram('Hello World!', 'heliowrd')).toBeFalsy();
});

test('Given a sentence: "freeCodeCamp" and the letters: "frcdmp" should return false', () => {
    expect(isPangram('freeCodeCamp', 'frcdmp')).toBeFalsy();
});

test('Given a sentence: "The quick brown fox jumps over the lazy dog." and the letters: "abcdefghijklmnopqrstuvwxyz" should return true', () => {
    expect(isPangram('The quick brown fox jumps over the lazy dog.', 'abcdefghijklmnopqrstuvwxyz')).toBeTruthy();
});