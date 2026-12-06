export const hasAtLeast3WordsWith7Chars = (text: string) : boolean => (text.match(/[a-z]{7,}/gi)?.length ?? 0) >= 3;

export const hasAtLeast2Hyphens = (text: string) : boolean => (text.match(/-/g)?.length ?? 0) >= 2;

export const hasAtLeast2ParenthesisSets = (text: string) : boolean => {
    const open = text.match(/\(/g)?.length ?? 0;
    const close = text.match(/\)/g)?.length ?? 0;
    return open >= 2 && close >= 2; 
}