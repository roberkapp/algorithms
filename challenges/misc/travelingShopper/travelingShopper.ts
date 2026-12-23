import { Money } from "./models";
import { toUSD } from "./utils";

export function travelingShopper(funds : Money, items: Money[]) : string {
    let balance = toUSD(...funds);

    for(const [index, item] of items.entries()){
        const itemCost = toUSD(...item);
        if(itemCost > balance) return `Buy the first ${index} items.`;

        balance -= itemCost; 
    }

    return 'Buy them all!';
}