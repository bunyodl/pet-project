import { useLocalSearchParams } from 'expo-router';

import { ShareCardView } from '@/views/share-card';

export default function ShareFightIdRoute() {
    const { fightId } = useLocalSearchParams<{ fightId: string }>();

    return <ShareCardView fightId={Number(fightId)} />;
}
