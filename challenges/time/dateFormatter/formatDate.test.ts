import {expect, test} from '@jest/globals';
import { formatDate } from './formatDate';

test('Given a string date: "December 6, 2025" should return: "2025-12-06"', () => {
    expect(formatDate('December 6, 2025')).toEqual('2025-12-06');
});

test('Given a string date: "January 1, 2000" should return: "2000-01-01"', () => {
    expect(formatDate('January 1, 2000')).toEqual('2000-01-01');
});

test('Given a string date: "September 7, 512" should return: "512-09-07"', () => {
    expect(formatDate('September 7, 512')).toEqual('512-09-07');
});

test('Given a string date: "May 24, 279" should return: "279-05-24"', () => {
    expect(formatDate('May 24, 279')).toEqual('279-05-24');
});