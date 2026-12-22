import type { FightDetailsResponse } from '@/shared/types/fight/fight-details-response.type';

import type { EventFightCardResponse } from '../types/event-fight-card-response.type';

export interface GroupedFightCard {
    cardType: string;
    fights: FightDetailsResponse[];
}

const MAIN_CARD = 'Main Card';

const DISPLAY_CARD_TYPE_ORDER = [
    'Main Card',
    'Postliminary Card',
    'Preliminary Card',
] as const;

const DISPLAY_CARD_TYPE_SET = new Set(DISPLAY_CARD_TYPE_ORDER);

const MAIN_CARD_PRIORITY = new Map<string, number>([
    ['Main Event', 0],
    ['Co-Main Event', 1],
    ['Main Card', 2],
]);

function getDisplayCardType(cardType: string): string {
    return MAIN_CARD_PRIORITY.has(cardType) ? MAIN_CARD : cardType;
}

function compareByFightNumber(
    a: FightDetailsResponse,
    b: FightDetailsResponse,
): number {
    return (
        (a.fightNumber ?? Number.MAX_SAFE_INTEGER) -
        (b.fightNumber ?? Number.MAX_SAFE_INTEGER)
    );
}

function compareMainCardFights(
    a: FightDetailsResponse,
    b: FightDetailsResponse,
): number {
    const orderDifference =
        (MAIN_CARD_PRIORITY.get(a.cardType) ?? Number.MAX_SAFE_INTEGER) -
        (MAIN_CARD_PRIORITY.get(b.cardType) ?? Number.MAX_SAFE_INTEGER);

    if (orderDifference !== 0) {
        return orderDifference;
    }

    return compareByFightNumber(a, b);
}

interface GroupFightCardsParams {
    fightCards: EventFightCardResponse[];
}

export function groupFightCards({
    fightCards,
}: GroupFightCardsParams): GroupedFightCard[] {
    const groupedFights = new Map<string, FightDetailsResponse[]>();

    for (const fightCard of fightCards) {
        const displayCardType = getDisplayCardType(fightCard.cardType);

        let fights = groupedFights.get(displayCardType);

        if (!fights) {
            fights = [];
            groupedFights.set(displayCardType, fights);
        }

        fights.push(...fightCard.fights);
    }

    for (const [cardType, fights] of groupedFights) {
        if (cardType === MAIN_CARD) {
            fights.sort(compareMainCardFights);
        } else {
            fights.sort(compareByFightNumber);
        }
    }

    const orderedCards: GroupedFightCard[] = [];

    for (const cardType of DISPLAY_CARD_TYPE_ORDER) {
        const fights = groupedFights.get(cardType);

        if (fights && fights.length > 0) {
            orderedCards.push({ cardType, fights });
        }
    }

    for (const [cardType, fights] of groupedFights) {
        if (
            !DISPLAY_CARD_TYPE_SET.has(
                cardType as (typeof DISPLAY_CARD_TYPE_ORDER)[number],
            )
        ) {
            orderedCards.push({ cardType, fights });
        }
    }

    return orderedCards;
}
