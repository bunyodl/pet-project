import type { FightFighterCardResponse } from '@/entities/fighter';

export function toBoutFighter(card: FightFighterCardResponse) {
    return {
        name: card.fullName,
        record: card.recordBeforeFight ?? '',
        imageUrl: card.fightPicURI,
    };
}
