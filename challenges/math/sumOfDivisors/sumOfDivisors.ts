export function sumOfDivisors(n: number) : number {
    let sum = 0;

    const limit = Math.sqrt(n);

    for(let i = 1; i <= limit; i++){
        if(n % i !== 0) continue;

        const complement = n / i;

        sum += i;

        if(complement !== i) sum += complement
    }
    return sum;
}