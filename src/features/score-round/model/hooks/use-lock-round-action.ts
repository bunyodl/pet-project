import { toast } from 'sonner-native';

import type {
    FighterSide,
    Margin,
    RoundScoringState,
} from '@/shared/api/mock/round-scoring/round-scoring';
import { requireOnline } from '@/shared/lib/offline/require-online';

import { useLockRound } from './use-lock-round';

interface RoundPick {
    round: number;
    winner: FighterSide | undefined;
    margin: Margin | undefined;
}

export function useLockRoundAction(fightId: number, state: RoundScoringState) {
    const lockRound = useLockRound(fightId, state);

    function lock({ round, winner, margin }: RoundPick, onLocked: () => void) {
        if (winner === undefined || margin === undefined || !requireOnline()) {
            return;
        }
        lockRound.mutate(
            { round, winner, margin },
            {
                onSuccess: onLocked,
                onError: error =>
                    toast.error(
                        error.message === `Round ${round} is locked.`
                            ? 'This round is locked.'
                            : 'Could not lock the round. Please try again.',
                    ),
            },
        );
    }

    return { lock, isPending: lockRound.isPending };
}
