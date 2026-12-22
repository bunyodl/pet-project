import { SessionGate } from '@/entities/user';

import { ShareCardScreen } from './share-card-screen';

export function ShareCardView({ fightId }: { fightId: number }) {
    return (
        <SessionGate required>
            <ShareCardScreen fightId={fightId} />
        </SessionGate>
    );
}
