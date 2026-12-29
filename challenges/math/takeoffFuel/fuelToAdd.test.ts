import {expect, test} from '@jest/globals';
import { fuelToAdd } from './fuelToAdd';

test('Given 0 current gallons and 1 required litter should return 1', () => expect(fuelToAdd(0, 1)).toBe(1));

test('Given 5 current gallons and 40 required litter should return 6', () => expect(fuelToAdd(5, 40)).toBe(6));

test('Given 10 current gallons and 30 required litter should return 0', () => expect(fuelToAdd(10, 30)).toBe(0));

test('Given 896 current gallons and 20500 required litter should return 4520', () => expect(fuelToAdd(896, 20500)).toBe(4520));

test('Given 1000 current gallons and 50000 required litter should return 12209', () => expect(fuelToAdd(1000, 50000)).toBe(12209));

