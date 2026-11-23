const UFC_ORGANIZATION_NAMES = ['ufc', 'ultimate fighting championship'];

export function isUfcOrganization(name: string | null | undefined): boolean {
    if (!name) return false;

    return UFC_ORGANIZATION_NAMES.includes(name.trim().toLowerCase());
}
