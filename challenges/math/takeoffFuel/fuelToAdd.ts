export function fuelToAdd(currentGallons: number, requiredLiters: number) : number {
    const requiredGallons = Math.ceil(requiredLiters / 3.78541);
    return currentGallons >= requiredGallons ? 0 : requiredGallons - currentGallons;
}