import { Redirect, useRouter } from 'expo-router';
import { View } from 'react-native';

import { useRecap } from '@/features/prediction-recap';

import { useGetUserPredictionProfile } from '@/entities/prediction';

import { entityHref } from '@/shared/config/entity-href';
import { routes } from '@/shared/config/routes';
import { ScreenEnter } from '@/shared/ui/screen-enter';

import { RecapContent } from './ui/recap-content';
import { RecapEmpty } from './ui/recap-empty';
import { RecapError } from './ui/recap-error';
import { RecapSkeleton } from './ui/recap-skeleton';
import { RecapTopBar } from './ui/recap-top-bar';

export function RecapView({ eventSlug }: { eventSlug: string }) {
    const router = useRouter();
    const recap = useRecap(eventSlug);
    const profile = useGetUserPredictionProfile().data?.profile;
    const close = () => router.dismissTo(routes.predictions);
    const eventHref = entityHref.event(eventSlug);

    if (recap.status === 'leave') {
        return <Redirect href={eventHref ?? routes.eventsHub} />;
    }

    return (
        <ScreenEnter>
            {recap.status === 'ready' ? (
                <RecapContent
                    eventSlug={eventSlug}
                    eventName={recap.eventName}
                    fights={recap.fights}
                    totals={recap.totals}
                    profile={profile}
                    onClose={close}
                />
            ) : (
                <View className="bg-background flex-1">
                    <RecapTopBar onClose={close} />
                    {recap.status === 'loading' ? <RecapSkeleton /> : null}
                    {recap.status === 'error' || recap.status === 'offline' ? (
                        <RecapError offline={recap.status === 'offline'} onRetry={recap.retry} />
                    ) : null}
                    {recap.status === 'empty' ? (
                        <RecapEmpty onOpenEvent={eventHref ? () => router.push(eventHref) : null} />
                    ) : null}
                </View>
            )}
        </ScreenEnter>
    );
}
