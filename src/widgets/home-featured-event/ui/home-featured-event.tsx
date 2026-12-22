import { View } from 'react-native';

import { useNow } from '@/shared/hooks/use-now';

import { useFeaturedEvent } from '../model/hooks/use-featured-event';
import { FeaturedEventEmpty } from './featured-event-empty';
import { FeaturedEventError } from './featured-event-error';
import { FeaturedEventLoading } from './featured-event-loading';
import { FeaturedEventReady } from './featured-event-ready';

const NOW_STEP_MS = 60_000;

type HomeFeaturedEventProps = {
    guardPredict: (action: () => void) => void;
};

export function HomeFeaturedEvent({ guardPredict }: HomeFeaturedEventProps) {
    const now = useNow(NOW_STEP_MS);
    const state = useFeaturedEvent();

    return (
        <View role="region" aria-label="Featured Event" className="px-4 pt-7">
            {state.status === 'loading' ? <FeaturedEventLoading /> : null}
            {state.status === 'error' ? (
                <FeaturedEventError onRetry={state.retry} />
            ) : null}
            {state.status === 'empty' ? <FeaturedEventEmpty /> : null}
            {state.status === 'ready' ? (
                <FeaturedEventReady
                    event={state.event}
                    now={now}
                    guardPredict={guardPredict}
                />
            ) : null}
        </View>
    );
}
