import { Response } from "./models";

export function speedCheck(speedMhp: number, speedLimitKph: number) : Response {
    const kmh = speedMhp * 1.60934;

    if(kmh <= speedLimitKph) return 'Not Speeding';
    if(kmh > speedLimitKph && kmh <= speedLimitKph + 5) return 'Warning';
    return 'Ticket';
}