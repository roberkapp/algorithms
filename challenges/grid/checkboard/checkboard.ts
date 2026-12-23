import { Board } from "./models";

export function createBoard(dimensions: [number, number]): Array<Board> {
    const [rows, cols] = dimensions;
    return Array.from({length: rows},(_,row) => Array.from({length: cols}, (_, col) => 
        (row + col) % 2 === 0 ? 'X' : 'O'
    ));
}