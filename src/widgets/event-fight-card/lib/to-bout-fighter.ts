import type { FightFighterCardResponse } from '@/entities/fighter';

import { routes } from '@/shared/config/routes';

export function toBoutFighter(card: FightFighterCardResponse) {
    return {
        name: card.fullName,
        record: card.recordBeforeFight ?? '',
        imageUrl: card.fightPicURI,
        href: card.slug ? routes.fighter(card.slug) : undefined,
    };
}
