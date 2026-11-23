import { safeTrim } from '@/shared/lib/strings/safe-trim';

const UNKNOWN_FIGHTER = 'Unknown Fighter';

export function getFighterDisplayName(
    fullName: string | null | undefined,
): string {
    return safeTrim(fullName) || UNKNOWN_FIGHTER;
}
