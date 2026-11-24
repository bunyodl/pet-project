import type { FighterSummaryResponse } from '@/entities/fighter';

import { routes } from '@/shared/config/routes';
import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';

import type { FighterSearchResult } from '../types/search-result.type';
import { joinWithDot } from './join-with-dot';

export function toFighterResult(
    fighter: FighterSummaryResponse,
): FighterSearchResult {
    return {
        kind: 'fighters',
        id: fighter.id,
        slug: fighter.slug,
        title: fighter.fullName,
        subtitle: joinWithDot([
            fighter.nickname ? `“${fighter.nickname}”` : null,
            fighter.fightingRecord?.weightClass,
        ]),
        initials: initialsFormatter(fighter.fullName),
        link: routes.fighter(fighter.slug),
        imageUrl: fighter.profilePicURI ?? '',
    };
}
