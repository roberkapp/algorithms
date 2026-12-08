import { getFactorial } from "./utils";

export function countPermutations(str: string) : number{
    const lettersFrequency : Map<string, number> = new Map();
    for(const letter of str){
        lettersFrequency.set(letter, (lettersFrequency.get(letter) ?? 0) + 1);
    }
    // With the frequency of every letter we get the factorial so we can divide the total by this number
    // This is to remove repetions that does not count as a original permutation.
    const frequencyFactorial = [...lettersFrequency.values()].reduce((acc, curr) => acc * getFactorial(curr) , 1);
    return getFactorial(str.length) / frequencyFactorial;
}