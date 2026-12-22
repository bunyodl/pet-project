export function getSearchLabel(total: number | null) {
    return total === null
        ? 'Search fighters'
        : `Search ${total.toLocaleString('en-US')} fighters`;
}
