import { useLocalSearchParams } from 'expo-router';

import { RecapView } from '@/views/recap';

export default function RecapEventSlugRoute() {
    const { eventSlug } = useLocalSearchParams<{ eventSlug: string }>();

    return <RecapView eventSlug={eventSlug} />;
}
