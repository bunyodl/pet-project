const UNKNOWN_NAME = 'TBA';

export function getLastName(fullName: string | null | undefined): string {
    const name = fullName?.trim();
    return name ? (name.split(/\s+/).at(-1) ?? name) : UNKNOWN_NAME;
}
