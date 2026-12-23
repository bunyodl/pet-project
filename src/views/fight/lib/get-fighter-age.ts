import type { FighterProfileResponse } from '@/entities/fighter';

import { parseDateOnly } from '@/shared/lib/dates/parse-date-only';

export function getFighterAge(
    profile: Pick<FighterProfileResponse, 'dateOfBirth' | 'age'> | undefined,
    now: number,
): string | null {
    const born = parseDateOnly(profile?.dateOfBirth);
    if (!born) {
        return profile?.age == null ? null : String(profile.age);
    }
    const today = new Date(now);
    const birthdayPassed =
        today.getMonth() > born.getMonth() ||
        (today.getMonth() === born.getMonth() && today.getDate() >= born.getDate());

    return String(today.getFullYear() - born.getFullYear() - (birthdayPassed ? 0 : 1));
}
