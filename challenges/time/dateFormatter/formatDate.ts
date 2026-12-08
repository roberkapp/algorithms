export function formatDate(dateString: string) : string {
    return new Date(dateString).toISOString().slice(0,10).replace(/^0+/,'');
}