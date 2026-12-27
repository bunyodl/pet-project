import type { FighterSummaryResponse } from '@/entities/fighter';

import { entityHref } from '@/shared/config/entity-href';
import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';

import type { FighterSearchResult } from '../types/search-result.type';
import { joinWithDot } from './join-with-dot';

export function toFighterResult(fighter: FighterSummaryResponse): FighterSearchResult {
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
        link: entityHref.fighter(fighter.slug),
        imageUrl: fighter.profilePicURI ?? '',
    };
}
