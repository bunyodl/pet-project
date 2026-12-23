import { toast } from 'sonner-native';

import type { AfterFightCard } from '@/shared/api/mock/round-scoring/round-scoring';
import { requireOnline } from '@/shared/lib/offline/require-online';

import { CARD_LOCKED_MESSAGE } from '../../config/score-fight';
import { useLockAfterCard } from './use-lock-after-card';

export function useLockCardAction(fightId: number) {
    const lockCard = useLockAfterCard(fightId);

    function lock(card: AfterFightCard | null) {
        if (!card || !requireOnline()) {
            return;
        }
        lockCard.mutate(card, {
            onError: error =>
                toast.error(
                    error.message === CARD_LOCKED_MESSAGE
                        ? CARD_LOCKED_MESSAGE
                        : 'Could not lock the card. Please try again.',
                ),
        });
    }

    return { lock, isPending: lockCard.isPending };
}
