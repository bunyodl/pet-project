export function pluralize(count: number, noun: string, suffix = 's') {
    return `${String(count)} ${noun}${count === 1 ? '' : suffix}`;
}
