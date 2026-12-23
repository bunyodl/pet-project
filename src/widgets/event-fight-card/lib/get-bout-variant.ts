import { BIG_BOUT_COUNT, MAIN_CARD } from '../config/card-sections';

export function getBoutVariant(cardType: string, index: number) {
    if (cardType !== MAIN_CARD || index >= BIG_BOUT_COUNT) {
        return 'compact';
    }

    return index === 0 ? 'main' : 'co-main';
}
