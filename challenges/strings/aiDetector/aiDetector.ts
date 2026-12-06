import { Response } from "./models";
import { hasAtLeast2Hyphens, hasAtLeast2ParenthesisSets, hasAtLeast3WordsWith7Chars } from "./utils";

export function aiDetector(text: string) : Response {
    const isAI = hasAtLeast2Hyphens(text) || hasAtLeast2ParenthesisSets(text) || hasAtLeast3WordsWith7Chars(text);
    if(isAI) return 'AI';
    return 'Human'
}