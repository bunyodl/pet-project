/**
 * Checks if a value is included in an array.
 * Added to avoid type errors when using the `includes` method with a readonly
 * array.
 *
 * @param array - The array to check.
 * @param value - The value to check.
 * @returns True if the value is included in the array, false otherwise.
 */
export function includes<T>(array: readonly T[], value: unknown): value is T {
    return array.includes(value as T);
}
