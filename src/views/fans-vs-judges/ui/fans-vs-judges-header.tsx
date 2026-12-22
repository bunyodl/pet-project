import { View } from 'react-native';

import type { Controversy } from '@/shared/api/mock/fans-vs-judges/fans-vs-judges';
import { ScreenHeader } from '@/shared/ui/screen-header';
import { Skeleton } from '@/shared/ui/skeleton';
import { StatusTag } from '@/shared/ui/status-tag';
import { Text } from '@/shared/ui/text';

import { CONTROVERSY } from '../config/fans-vs-judges-views';

type FansVsJudgesHeaderProps = {
    backLabel: string;
    controversy: Controversy | undefined;
    onBack: () => void;
};

export function FansVsJudgesHeader({
    backLabel,
    controversy,
    onBack,
}: FansVsJudgesHeaderProps) {
    const badge = controversy ? CONTROVERSY[controversy] : null;

    return (
        <View className="gap-1.5">
            <ScreenHeader backLabel={backLabel} onBack={onBack} />
            <Text
                role="heading"
                aria-level={1}
                className="text-title font-bold"
            >
                Fans vs. Judges
            </Text>
            {badge ? (
                <View className="flex-row flex-wrap items-center gap-2">
                    <StatusTag variant={badge.variant} label={badge.label} />
                    <Text className="text-body-sm text-text-muted">
                        {badge.line}
                    </Text>
                </View>
            ) : (
                <Skeleton className="h-6.5 w-64 rounded-full" />
            )}
        </View>
    );
}
