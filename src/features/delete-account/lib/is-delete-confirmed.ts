export const DELETE_WORD = 'DELETE';

export function isDeleteConfirmed(typed: string): boolean {
    return typed === DELETE_WORD;
}
