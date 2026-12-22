import { useLocalSearchParams } from 'expo-router';

import { FightScreen } from '@/views/fight';

import { ServerErrorBoundary } from '@/widgets/server-error';

export const ErrorBoundary = ServerErrorBoundary;

export default function FightsFightIdRoute() {
    const { fightId } = useLocalSearchParams<{ fightId: string }>();

    return <FightScreen fightId={Number(fightId)} />;
}
