import {expect, test} from '@jest/globals';
import { speedCheck } from './speedCheck';

test('Given a speed of 30mph and a speed limit of 70km/h should return "Not Speeding"', () => {
    expect(speedCheck(30, 70)).toEqual('Not Speeding');
});

test('Given a speed of 40mph and a speed limit of 60km/h should return "Warning"', () => {
    expect(speedCheck(40, 60)).toEqual('Warning');
});

test('Given a speed of 60mph and a speed limit of 90km/h should return "Ticket"', () => {
    expect(speedCheck(60, 90)).toEqual('Ticket');
});