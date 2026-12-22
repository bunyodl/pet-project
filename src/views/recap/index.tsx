import { Redirect, useRouter } from 'expo-router';
import { View } from 'react-native';

import { useLevelUpWatch, useRecap } from '@/features/prediction-recap';
import { usePredictionSettings } from '@/features/prediction-settings';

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
    const { settings } = usePredictionSettings();
    const profile = useLevelUpWatch({
        enabled: recap.status === 'ready',
        tonightXp: recap.totals.xp,
        eventSlug,
        vibration: settings.vibration,
    });
    const close = () => router.navigate(routes.predictions);

    if (recap.status === 'not-finished') {
        return <Redirect href={routes.event(eventSlug)} />;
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
                        <RecapError
                            offline={recap.status === 'offline'}
                            onRetry={recap.retry}
                        />
                    ) : null}
                    {recap.status === 'empty' ? (
                        <RecapEmpty
                            onOpenEvent={() =>
                                router.push(routes.event(eventSlug))
                            }
                        />
                    ) : null}
                </View>
            )}
        </ScreenEnter>
    );
}
