export function pairwise(arr: number[], target: number) : number{
    let total = 0;
    for(let i = 0; i < arr.length; i++){
        for(let j = 1 + i; j < arr.length; j++){
            if(arr[i] + arr[j] === target) total += i + j;
        }
    }
    return total;
}