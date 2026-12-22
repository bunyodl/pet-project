import { View } from 'react-native';

import { usePenalties } from '@/features/xp-penalties';

import { ScreenEnter } from '@/shared/ui/screen-enter';
import { ServerErrorEmptyState } from '@/shared/ui/server-error-empty-state';

import { PenaltyRecapScreen } from './penalty-recap-screen';
import { RecapSkeleton } from './recap-skeleton';

export function PenaltyRecapView() {
    const penalties = usePenalties();

    return (
        <ScreenEnter>
            {penalties.data ? (
                <PenaltyRecapScreen penalties={penalties.data} />
            ) : (
                <View className="bg-background flex-1">
                    {penalties.isError ? (
                        <View className="flex-1 justify-center">
                            <ServerErrorEmptyState
                                errorCode="PENALTIES"
                                onRetry={() => void penalties.refetch()}
                            />
                        </View>
                    ) : (
                        <RecapSkeleton />
                    )}
                </View>
            )}
        </ScreenEnter>
    );
}
