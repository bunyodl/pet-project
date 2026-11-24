export function joinWithDot(parts: (string | null | undefined)[]) {
    const present = parts.filter((part): part is string => Boolean(part));
    return present.length > 0 ? present.join(' · ') : null;
}
