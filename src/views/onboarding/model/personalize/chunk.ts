export function chunk<T>(items: T[], size: number): T[][] {
    const rows: T[][] = [];
    for (let start = 0; start < items.length; start += size) {
        rows.push(items.slice(start, start + size));
    }
    return rows;
}
