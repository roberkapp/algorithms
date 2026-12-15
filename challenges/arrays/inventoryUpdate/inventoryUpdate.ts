type StoreItem = [number, string]

export function updateInventory(inventory: StoreItem[], shipment: StoreItem[]) : StoreItem[]{
    const stock : Map<string, number> = new Map();

    for(const [quantity, item] of inventory){
        stock.set(item, quantity);
    }

    for(const [quantity, item] of shipment){
        stock.set(item, (stock.get(item) ?? 0) + quantity);
    }
    return Array.from(stock,(([item, quantity]) => [quantity, item]));
}