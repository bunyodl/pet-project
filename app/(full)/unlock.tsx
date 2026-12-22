import { useLocalSearchParams } from 'expo-router';

import { UnlockView } from '@/views/unlock';

export default function UnlockRoute() {
    const { kind, event } = useLocalSearchParams<{
        kind?: string;
        event?: string;
    }>();

    return <UnlockView kind={kind} eventSlug={event} />;
}
