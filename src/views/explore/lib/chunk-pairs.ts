export function chunkPairs<T>(items: readonly T[]): T[][] {
    const rows: T[][] = [];
    for (let index = 0; index < items.length; index += 2) {
        rows.push(items.slice(index, index + 2));
    }

    return rows;
}
