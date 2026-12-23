export function shortenFighterName(fullName: string): string {
    const words = fullName.trim().split(/\s+/);
    const [first, ...rest] = words;

    if (!first || rest.length === 0) {
        return fullName;
    }

    return `${first.charAt(0)}. ${rest.join(' ')}`;
}
