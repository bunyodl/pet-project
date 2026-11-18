/**
 * Formats a string (usually a name or title) into its initials.
 * Takes the first character of each word, uppercases the result,
 * and returns at most two characters.
 *
 * Examples:
 *   initialsFormatter('John Doe')      // 'JD'
 *   initialsFormatter('Bruce Lee')     // 'BL'
 *   initialsFormatter('Oscar')         // 'O'
 *   initialsFormatter('')              // ''
 *
 * @param text - The input string to extract initials from.
 * @returns The uppercase initials (max length 2).
 */
export function initialsFormatter(text: string) {
    return text
        .split(' ')
        .map(word => word[0] ?? '')
        .join('')
        .toUpperCase()
        .slice(0, 2);
}
