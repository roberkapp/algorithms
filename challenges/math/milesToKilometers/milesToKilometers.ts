export function convertToKM(miles: number) : number {
    const milePerKm = 1.60934;
    return Number((milePerKm * miles).toFixed(2));
}