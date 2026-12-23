import { Redirect } from 'expo-router';

import type { GetEventFightResponse } from '@/entities/event';

import { routes } from '@/shared/config/routes';

import { useShareScorecard } from '../model/hooks/use-share-scorecard';
import { ShareCardLoaded } from './share-card-loaded';
import { ShareCardPending } from './share-card-pending';

interface ShareCardFightProps {
    fight: GetEventFightResponse['fight'];
    onBack: () => void;
}

export function ShareCardFight({ fight, onBack }: ShareCardFightProps) {
    const state = useShareScorecard(fight);

    if (state.status === 'none') {
        return <Redirect href={routes.fight(String(fight.id))} />;
    }
    if (state.status === 'pending') {
        return <ShareCardPending failure={null} onBack={onBack} />;
    }
    return <ShareCardLoaded card={state.card} onBack={onBack} />;
}
