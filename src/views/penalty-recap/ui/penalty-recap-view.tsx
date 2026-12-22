import { View } from 'react-native';

import { ServerErrorView } from '@/widgets/server-error';

import { usePenalties } from '@/features/xp-penalties';

import { ScreenEnter } from '@/shared/ui/screen-enter';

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
                        <ServerErrorView
                            error={penalties.error}
                            onRetry={() => void penalties.refetch()}
                        />
                    ) : (
                        <RecapSkeleton />
                    )}
                </View>
            )}
        </ScreenEnter>
    );
}
