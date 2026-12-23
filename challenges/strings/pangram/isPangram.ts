export function isPangram(sentence: string, letters: string) : boolean {
    const needed = new Set(sentence.replace(/[^a-z]/gi,'').toLowerCase());
    const required = new Set(letters);

    return needed.size === required.size && [...required].every(letter => needed.has(letter)); 
}