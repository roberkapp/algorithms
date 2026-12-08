export const pluralize = (value: number | string, word: string) : string => {
    const pluralRules = new Intl.PluralRules('en-US');
    return pluralRules.select(Number(value)) === 'one' ? word : word + 's'; 
}