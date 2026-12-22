import { useLocalSearchParams } from 'expo-router';

import { PenaltyPickView } from '@/views/penalty-pick';

export default function PenaltyPickRoute() {
    const { event, fight } = useLocalSearchParams<{
        event?: string;
        fight?: string;
    }>();
    const fightId = Number(fight);

    return (
        <PenaltyPickView
            eventSlug={event}
            fightId={Number.isInteger(fightId) ? fightId : undefined}
        />
    );
}
