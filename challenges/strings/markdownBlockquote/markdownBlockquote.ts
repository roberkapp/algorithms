export function markdownBlockquote(markdown: string) : string {
    return markdown.replace(/^ *> +(\S.*)$/, '<blockquote>$1</blockquote>');
};