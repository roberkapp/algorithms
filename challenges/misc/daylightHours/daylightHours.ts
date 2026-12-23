import { latitudeHours, latitudMultiple } from "./const";

export function daylightHours(latitude: number) : number {
    const hoursPerLatitude : Map<number,number> = new Map(latitudeHours);
    const roundedLatitude = Math.round(latitude / latitudMultiple) * latitudMultiple;
    return hoursPerLatitude.get(roundedLatitude)!;
}