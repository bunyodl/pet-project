import { useLocalSearchParams } from 'expo-router';

import { FightScreen } from '@/views/fight';

export { ServerErrorBoundary as ErrorBoundary } from '@/widgets/server-error';

export default function FightsFightIdRoute() {
    const { fightId } = useLocalSearchParams<{ fightId: string }>();

    return <FightScreen fightId={Number(fightId)} />;
}
