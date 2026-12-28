import { PLAYS, Play, Response } from "./models";

export function rockPaperScissors(player1: Play, player2: Play) : Response {
    if(PLAYS[player1] === player2) return 'Player 1 wins';
    if(PLAYS[player2] === player1) return 'Player 2 wins';
    return 'Tie';
}