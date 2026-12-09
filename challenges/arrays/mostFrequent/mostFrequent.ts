export function mostFrequent<T>(arr: [T,...T[]]): T {
    const frequency : Map<T,number> = new Map();
    let mostFrequentItem : T = arr[0];
    let maxFrequency = 0;
    
    for(const item of arr){
        const count = (frequency.get(item) ?? 0) + 1;
        frequency.set(item, count);

        if(count > maxFrequency){
            maxFrequency = count;
            mostFrequentItem = item;
        }
    }
    return mostFrequentItem;
}