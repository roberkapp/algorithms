export function compressString(sentence: string) : string {
    const words = sentence.split(' ');
    const response = [];
    let count = 1;

    for(let i = 0; i < words.length; i++){
        const curr = words[i];
        const next = words[i + 1];

        if(curr === next){
            count++;
            continue;
        }

        response.push(count > 1 ? `${curr}(${count})` : curr);
        count = 1;
    }
    return response.join(' ');
}