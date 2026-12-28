export function toScreamingSnakeCase(variableName: string) : string {
    return variableName
        .replace(/(?<!^)(?=[A-Z])|-/g, '_')
        .toUpperCase();
}