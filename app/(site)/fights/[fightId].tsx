import { useLocalSearchParams } from 'expo-router';

import { FightScreen } from '@/views/fight';

export default function FightsFightIdRoute() {
    const { fightId } = useLocalSearchParams<{ fightId: string }>();

    return <FightScreen fightId={Number(fightId)} />;
}
