export function consonantCount(text: string, target: number) : boolean{
    return (text.match(/[b-df-hj-np-tv-z]/gi)?.length ?? 0) === target;
}