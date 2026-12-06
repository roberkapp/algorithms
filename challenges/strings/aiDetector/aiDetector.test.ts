import {expect, test} from '@jest/globals';
import { aiDetector } from './aiDetector';

test('Given the text: "The quick brown fox jumped over the lazy dog." should return "Human"', () => {
    expect(aiDetector('The quick brown fox jumped over the lazy dog.')).toBe('Human');
});

test('Given the text: "The hypersonic brown fox - jumped (over) the lazy dog." should return "Human"', () => {
    expect(aiDetector('The hypersonic brown fox - jumped (over) the lazy dog.')).toBe('Human');
});

test('Given the text: "Yes - you\'re right! I made a mistake there - let me try again." should return "AI"', () => {
    expect(aiDetector('Yes - you\'re right! I made a mistake there - let me try again.')).toBe('AI');
});

test('Given the text: "The extraordinary students were studying vivaciously." should return "AI"', () => {
    expect(aiDetector('The extraordinary students were studying vivaciously.')).toBe('AI');
});

test('Given the text: "The (excited) student was (coding) in the library." should return "AI"', () => {
    expect(aiDetector('The (excited) student was (coding) in the library.')).toBe('AI');
});