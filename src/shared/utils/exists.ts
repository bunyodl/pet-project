/**
 * Checks if a value is not null or undefined.
 *
 * @param value - The value to check.
 * @returns True if the value is not null or undefined, false otherwise.
 */
export function exists<T>(
    value: T | null | undefined,
): value is NonNullable<T> {
    return value !== null && value !== undefined;
}
