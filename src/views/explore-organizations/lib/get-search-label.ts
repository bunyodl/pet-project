export function getSearchLabel(total: number | null) {
    return total === null
        ? 'Search organizations'
        : `Search ${total.toLocaleString('en-US')} organizations`;
}
