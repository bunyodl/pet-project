import { View } from 'react-native';

import { ServerErrorView } from '@/widgets/server-error';

import { usePenalties } from '@/features/xp-penalties';

import { ScreenEnter } from '@/shared/ui/screen-enter';

import { PenaltyResultsScreen } from './penalty-results-screen';
import { ResultsSkeleton } from './results-skeleton';

export function PenaltyResultsView() {
    const penalties = usePenalties();

    return (
        <ScreenEnter>
            {penalties.data ? (
                <PenaltyResultsScreen penalties={penalties.data} />
            ) : (
                <View className="bg-background flex-1">
                    {penalties.isError ? (
                        <ServerErrorView
                            error={penalties.error}
                            onRetry={() => void penalties.refetch()}
                        />
                    ) : (
                        <ResultsSkeleton />
                    )}
                </View>
            )}
        </ScreenEnter>
    );
}
