import { routes } from '@/shared/config/routes';
import type { FightFighterCardResponse } from '@/shared/types/fight/fight-fighter-card-response.type';

export function toBoutFighter(card: FightFighterCardResponse) {
    return {
        name: card.fullName,
        record: card.recordBeforeFight ?? '',
        imageUrl: card.fightPicURI,
        href: card.slug ? routes.fighter(card.slug) : undefined,
    };
}
