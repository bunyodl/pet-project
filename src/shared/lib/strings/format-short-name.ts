export function formatShortName(fullName: string): string {
    const [first = '', ...rest] = fullName.trim().split(/\s+/);
    const last = rest.at(-1);
    return last ? `${first.charAt(0)}. ${last}` : first;
}
