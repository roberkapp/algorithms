import {expect, test} from '@jest/globals';
import { parseImage } from './parseImage';

test('Given a markdown: "![Cute cat](cat.png)" should return "<img src="cat.png" alt="Cute cat">"', () => expect(parseImage('![Cute cat](cat.png)')).toEqual('<img src="cat.png" alt="Cute cat">'));

test('Given a markdown: "![Rocket Ship](https://freecodecamp.org/cdn/rocket-ship.jpg)" should return "<img src="https://freecodecamp.org/cdn/rocket-ship.jpg" alt="Rocket Ship">"', () => expect(parseImage('![Cute cat](cat.png)')).toEqual('<img src="cat.png" alt="Cute cat">'));

test('Given a markdown: "![Cute cats!](https://freecodecamp.org/cats.jpeg)" should return "<img src="https://freecodecamp.org/cats.jpeg" alt="Cute cats!">"', () => expect(parseImage('![Cute cats!](https://freecodecamp.org/cats.jpeg)')).toEqual('<img src="https://freecodecamp.org/cats.jpeg" alt="Cute cats!">'));
