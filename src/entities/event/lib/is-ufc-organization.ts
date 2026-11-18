/** Normalized organization names that identify the UFC across environments. */
const UFC_ORGANIZATION_NAMES = ['ufc', 'ultimate fighting championship'];

/**
 * Checks whether an organization name refers to the UFC.
 *
 * Matches by normalized name rather than ID because organization IDs
 * differ between environments.
 *
 * @param name - Organization name or alias to check.
 * @returns True when the name identifies the UFC.
 */
export function isUfcOrganization(name: string | null | undefined): boolean {
    if (!name) return false;

    return UFC_ORGANIZATION_NAMES.includes(name.trim().toLowerCase());
}
