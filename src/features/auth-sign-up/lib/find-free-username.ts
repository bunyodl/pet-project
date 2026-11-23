import { usernameSchema } from '@/shared/schemas/username.schema';

const USERNAME_MIN_LENGTH = 3;
const USERNAME_MAX_LENGTH = 20;
const SUFFIX_LENGTH = 2;
const SUFFIX_RETRIES = 5;

export function baseUsername(email: string): string {
    const local = (email.split('@')[0] ?? '')
        .toLowerCase()
        .replace(/[^a-z0-9_]/g, '');
    const named = local.length >= USERNAME_MIN_LENGTH ? local : `${local}user`;

    return named.slice(0, USERNAME_MAX_LENGTH);
}

function randomDigits(): string {
    return String(Math.floor(Math.random() * 10 ** SUFFIX_LENGTH)).padStart(
        SUFFIX_LENGTH,
        '0',
    );
}

function withSuffix(base: string, digits: string): string {
    return `${base.slice(0, USERNAME_MAX_LENGTH - SUFFIX_LENGTH)}${digits}`;
}

/** A free username derived from the e-mail, or null when every try is taken. */
export async function findFreeUsername(
    email: string,
    isAvailable: (username: string) => Promise<boolean>,
    nextDigits: () => string = randomDigits,
): Promise<string | null> {
    const base = baseUsername(email);
    if (!usernameSchema.safeParse(base).success) return null;
    if (await isAvailable(base)) return base;

    for (let attempt = 0; attempt < SUFFIX_RETRIES; attempt++) {
        const candidate = withSuffix(base, nextDigits());
        if (await isAvailable(candidate)) return candidate;
    }
    return null;
}
