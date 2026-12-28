import {expect, test} from '@jest/globals';
import { rockPaperScissors } from './rockPaperScissors';

test('If player1 uses: "Paper" and player2: "Rock" should return "Player 1 wins"',() => expect(rockPaperScissors('Paper', 'Rock')).toEqual('Player 1 wins'));
test('If player1 uses: "Paper" and player2: "Scissors" should return "Player 2 wins"',() => expect(rockPaperScissors('Paper', 'Scissors')).toEqual('Player 2 wins'));
test('If player1 uses: "Rock" and player2: "Scissors" should return "Player 1 wins"',() => expect(rockPaperScissors('Rock', 'Scissors')).toEqual('Player 1 wins'));
test('If player1 uses: "Paper" and player2: "Paper" should return "Tie"',() => expect(rockPaperScissors('Paper', 'Paper')).toEqual('Tie'));
