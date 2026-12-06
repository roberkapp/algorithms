export function camelToSnake(camel: string) : string {
    return [...camel]
        .map((letter) => letter === letter.toUpperCase() ? '_' + letter.toLowerCase() : letter)
        .join('');
}