import {expect , test} from '@jest/globals';
import { markdownBlockquote } from './markdownBlockquote';

test('Given the text: "> This is a quote" should return "<blockquote>This is a quote</blockquote>"', () => {
  expect(markdownBlockquote("> This is a quote")).toEqual("<blockquote>This is a quote</blockquote>");  
});

test('Given the text: " > This is also a quote" should return "<blockquote>This is also a quote</blockquote>"', () => {
  expect(markdownBlockquote(" > This is also a quote")).toEqual("<blockquote>This is also a quote</blockquote>");  
});

test('Given the text: "  >    So  Is  This" should return "<blockquote>So  Is  This</blockquote>"', () => {
  expect(markdownBlockquote("  >    So  Is  This")).toEqual("<blockquote>So  Is  This</blockquote>");  
});