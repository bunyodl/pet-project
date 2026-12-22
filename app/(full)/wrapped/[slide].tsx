import { useLocalSearchParams } from 'expo-router';

import { WrappedPlayerView } from '@/views/wrapped';

export default function WrappedSlideRoute() {
    const { slide } = useLocalSearchParams<{ slide?: string }>();

    return <WrappedPlayerView slide={slide} />;
}
