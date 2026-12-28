export function parseImage(markdown: string) : string {
    return markdown.replace(/^!\[(.*?)\]\((.*?)\)/, '<img src="$2" alt="$1">')
}