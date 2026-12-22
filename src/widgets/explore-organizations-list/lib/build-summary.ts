export function buildSummary(total: number) {
    const noun = total === 1 ? 'organization' : 'organizations';
    return `${total.toLocaleString('en-US')} ${noun}`;
}
