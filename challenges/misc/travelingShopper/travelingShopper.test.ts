import {expect, test} from '@jest/globals';
import { travelingShopper } from './travelingShopper';


test('Given the funds: ["150.00", "USD"] and these items: [["50.00", "USD"], ["75.00", "USD"], ["30.00", "USD"]] should return: "Buy the first 2 items."', () => {
    expect(travelingShopper(["150.00", "USD"],[["50.00", "USD"], ["75.00", "USD"], ["30.00", "USD"]])).toEqual('Buy the first 2 items.')
});

test('Given the funds: ["200.00", "EUR"] and these items: [["50.00", "USD"], ["50.00", "USD"]] should return: "Buy them all!"', () => {
    expect(travelingShopper(["200.00", "EUR"], [["50.00", "USD"], ["50.00", "USD"]])).toEqual('Buy them all!');
});