import {expect, test} from '@jest/globals';
import { calculateAge } from './calculateAge';

test('Given a birthdate: "2000-11-20" should return: 25' , () => {
    expect(calculateAge('2000-11-20')).toBe(25);
});

test('Given a birthdate: "2000-12-01" should return: 24' , () => {
    expect(calculateAge('2000-12-01')).toBe(24);
});

test('Given a birthdate: "2014-10-25" should return: 11' , () => {
    expect(calculateAge('2014-10-25')).toBe(11);
});