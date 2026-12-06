import {expect, test} from '@jest/globals';
import { camelToSnake } from './camelToSnake';

test('Given a camel: "helloWorld" to return: "hello_world"', () => {
    expect(camelToSnake('helloWorld')).toEqual('hello_world');
});

test('Given a camel: "myVariableName" to return: "my_variable_name"', () => {
    expect(camelToSnake('myVariableName')).toEqual('my_variable_name');
});

test('Given a camel: "freecodecampDailyChallenges" to return: "freecodecamp_daily_challenges"', () => {
    expect(camelToSnake('freecodecampDailyChallenges')).toEqual('freecodecamp_daily_challenges');
});