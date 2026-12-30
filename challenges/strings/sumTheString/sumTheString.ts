export function sumTheString(str : string) : number {
    return (str.match(/\d+/g) ?? [])
        .reduce((acc, curr) => acc + Number(curr), 0);
} 