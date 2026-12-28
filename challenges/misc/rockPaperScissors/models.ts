export enum PLAYS {
    Rock = 'Scissors',
    Paper = 'Rock',
    Scissors = 'Paper'
};

export type Play = keyof typeof PLAYS;

export type Response = 'Player 1 wins' | 'Player 2 wins' | 'Tie';