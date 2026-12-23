export function purgeMostFrequent<T>(arr: T[]) : T[] {
    const frequencies : Map<T,number> = new Map();
    let maxFrequency = 0;

    for(const item of arr){
        const count = (frequencies.get(item) ?? 0) + 1;
        frequencies.set(item,count);
        
        maxFrequency = Math.max(maxFrequency,count);
    }
    return arr.filter((item) => frequencies.get(item)! < maxFrequency);
}