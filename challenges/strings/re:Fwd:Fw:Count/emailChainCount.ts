export function emailChainCount(subject: string) : number {
    return subject.match(/(fw:|fwd:|re:)/gi)?.length ?? 0;
}