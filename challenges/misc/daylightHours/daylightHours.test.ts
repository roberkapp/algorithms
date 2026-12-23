import {expect, test} from '@jest/globals';
import { daylightHours } from './daylightHours';

test('Given a latitude of -90 should return 24 daylight hours.', () => {
    expect(daylightHours(-90)).toBe(24);
});

test('Given a latitude of 0 should return 12 daylight hours.', () => {
    expect(daylightHours(0)).toBe(12);
});

test('Given a latitude of 23 should return 10 daylight hours.', () => {
    expect(daylightHours(23)).toBe(10);
});

test('Given a latitude of 88 should return 0 daylight hours.', () => {
    expect(daylightHours(88)).toBe(0);
});