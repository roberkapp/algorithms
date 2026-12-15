export function titleCase(title: string) : string {
    return title
        .split(' ')
        .map((word) => `${word[0].toUpperCase()}${word.slice(1).toLowerCase()}`)
        .join(' ');
}