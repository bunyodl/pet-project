import type { FighterSummaryResponse } from '@/entities/fighter';

import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';

import type { ExploreFighterItem } from '../types/explore-fighters.type';

export function toFighterItem(
    fighter: FighterSummaryResponse,
): ExploreFighterItem {
    const record = fighter.fightingRecord;
    const meta = [record?.weightClass, record?.organizationName]
        .filter(Boolean)
        .join(' · ');

    return {
        slug: fighter.slug,
        name: fighter.fullName,
        initials: initialsFormatter(fighter.fullName),
        meta: meta || (fighter.regionName ?? ''),
        avatarUri: fighter.profilePicURI,
    };
}
