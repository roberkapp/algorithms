import {expect, test} from '@jest/globals';
import { createBoard } from './checkboard';

test('Given the dimensions: [3,3] should return a board: [["X", "O", "X"], ["O", "X", "O"], ["X", "O", "X"]]', () => {
    expect(createBoard([3,3])).toEqual([["X", "O", "X"], ["O", "X", "O"], ["X", "O", "X"]])
});

test('Given the dimensions: [2,10] should return a board: [["X", "O", "X", "O", "X", "O", "X", "O", "X", "O"], ["O", "X", "O", "X", "O", "X", "O", "X", "O", "X"]]', () => {
    expect(createBoard([2,10])).toEqual([["X", "O", "X", "O", "X", "O", "X", "O", "X", "O"], ["O", "X", "O", "X", "O", "X", "O", "X", "O", "X"]])
});