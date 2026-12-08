import { pluralize } from "./utils";

export function convertToKgs(lbs: number) : string {
    const kgs = (lbs * 0.453592).toFixed(2);
    return `${lbs} ${pluralize(lbs,'pound')} equals ${kgs} ${pluralize(kgs,'kilogram')}.`;
}