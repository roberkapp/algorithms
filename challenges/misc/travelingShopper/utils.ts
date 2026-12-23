import { CURRENCIES, Currency } from "./models";

export const toUSD = (value: string, currency: Currency) : number => Number(value) * CURRENCIES[currency];