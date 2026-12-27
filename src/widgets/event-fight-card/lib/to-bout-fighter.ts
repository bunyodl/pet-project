import { entityHref } from '@/shared/config/entity-href';
import type { FightFighterCardResponse } from '@/shared/types/fight/fight-fighter-card-response.type';

export function toBoutFighter(card: FightFighterCardResponse) {
    return {
        name: card.fullName,
        record: card.recordBeforeFight ?? '',
        imageUrl: card.fightPicURI,
        href: card.slug ? (entityHref.fighter(card.slug) ?? undefined) : undefined,
    };
}
