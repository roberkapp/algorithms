export enum CURRENCIES  {
    USD = 1.00,
    EUR = 1.10,
    GBP = 1.25,
    JPY = 0.0070,
    CAD = 0.75
}

export type Currency = keyof typeof CURRENCIES;

export type Money = [string, Currency];