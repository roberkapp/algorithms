import {expect, test} from '@jest/globals';
import { titleCase } from './titleCase';

test('Given a title: "hello world" should return "Hello World"', () => {
    expect(titleCase('hello world')).toEqual('Hello World');
})

test('Given a title: "JAVASCRIPT AND PYTHON" should return "Javascript And Python"', () => {
    expect(titleCase('JAVASCRIPT AND PYTHON')).toEqual('Javascript And Python');
});