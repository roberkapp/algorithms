import {expect, test} from '@jest/globals';
import { convertListItem } from './convertListItem';

test('Given the text: "1. My item" should return "<li>My item</li>"', () => {
    expect(convertListItem('1. My item')).toEqual('<li>My item</li>');
});

test('Given the text: " 1.  Another item" should return "<li>Another item</li>"', () => {
    expect(convertListItem(' 1.  Another item')).toEqual('<li>Another item</li>');
});

test('Given the text: "1 . invalid item" should return "Invalid format"', () => {
    expect(convertListItem('1 . invalid item')).toEqual('Invalid format');
});