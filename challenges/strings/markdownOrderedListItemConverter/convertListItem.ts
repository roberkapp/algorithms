export function convertListItem(text: string) : string {
    const [, item] = text.match(/^\s*[1-9]\d*\. +(\S.*)$/) ?? [];
    return item ? `<li>${item}</li>` : 'Invalid format';
}