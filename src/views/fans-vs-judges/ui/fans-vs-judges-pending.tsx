import { ScrollView, View } from 'react-native';

import { PinnedLayer } from '@/shared/ui/pinned-back';
import { ScreenHeader } from '@/shared/ui/screen-header';
import { Skeleton } from '@/shared/ui/skeleton';

import { useBackToFight } from '../model/hooks/use-back-to-fight';
import { LoadErrorBanner } from './load-error-banner';
import { ViewSkeleton } from './view-skeleton';

interface FansVsJudgesPendingProps {
    fightId: number;
    failure: 'offline' | 'error' | null;
    onRetry: () => void;
}

export function FansVsJudgesPending({ fightId, failure, onRetry }: FansVsJudgesPendingProps) {
    const onBack = useBackToFight(fightId);

    return (
        <PinnedLayer>
            <ScrollView className="bg-background" contentContainerClassName="px-4 pb-10">
                <ScreenHeader backLabel="Fight" onBack={onBack} />
                {failure ? (
                    <LoadErrorBanner offline={failure === 'offline'} onRetry={onRetry} />
                ) : (
                    <View aria-busy aria-label="Loading Fans vs Judges">
                        <Skeleton className="mt-1.5 h-8 w-56 rounded-sm" />
                        <Skeleton className="mt-4 h-9 w-full rounded-full" />
                        <ViewSkeleton />
                    </View>
                )}
            </ScrollView>
        </PinnedLayer>
    );
}
