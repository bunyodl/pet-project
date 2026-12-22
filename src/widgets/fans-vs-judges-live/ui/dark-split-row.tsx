import { View } from 'react-native';

import type { FanShare } from '@/shared/api/mock/fans-vs-judges/fans-vs-judges';
import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

import { DarkSplitBar } from './dark-split-bar';

type DarkSplitRowProps = {
    label: string;
    share: FanShare;
};

export function DarkSplitRow({ label, share }: DarkSplitRowProps) {
    const { leftPercent, rightPercent } = share;

    return (
        <View
            accessible
            aria-label={`${label}: ${leftPercent}% to ${rightPercent}%`}
            className="flex-row items-center gap-2.5"
        >
            <Text
                className={cn(
                    'font-display text-section text-on-dark w-11',
                    rightPercent > leftPercent && 'text-on-dark-muted',
                )}
            >
                {`${leftPercent}%`}
            </Text>
            <View className="flex-1 gap-1">
                <Text className="text-micro text-on-dark-muted text-center font-semibold">
                    {label}
                </Text>
                <DarkSplitBar {...share} />
            </View>
            <Text
                className={cn(
                    'font-display text-section text-on-dark w-11 text-right',
                    leftPercent > rightPercent && 'text-on-dark-muted',
                )}
            >
                {`${rightPercent}%`}
            </Text>
        </View>
    );
}
