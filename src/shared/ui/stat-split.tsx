import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

type StatSplitProps = {
    label: string;
    left: number;
    right: number;
    leftText?: string;
    rightText?: string;
    className?: string;
};

function StatSplit({
    label,
    left,
    right,
    leftText = String(left),
    rightText = String(right),
    className,
}: StatSplitProps) {
    const empty = left <= 0 && right <= 0;

    return (
        <View
            accessible
            aria-label={`${label}: ${leftText} to ${rightText}`}
            className={cn('gap-1.25', className)}
        >
            <View className="flex-row items-center">
                <Text className="text-body-sm text-primary-text flex-1 font-bold">
                    {leftText}
                </Text>
                <Text className="text-body-sm text-text-muted">{label}</Text>
                <Text className="text-body-sm text-ink flex-1 text-right font-bold">
                    {rightText}
                </Text>
            </View>
            <View className="h-1.5 flex-row gap-[3px]">
                {empty ? (
                    <>
                        <View className="bg-surface flex-1 rounded-[3px]" />
                        <View className="bg-surface flex-1 rounded-[3px]" />
                    </>
                ) : (
                    <>
                        {left > 0 ? (
                            <View
                                className="bg-primary rounded-[3px]"
                                style={{ flex: left }}
                            />
                        ) : null}
                        {right > 0 ? (
                            <View
                                className="bg-ink rounded-[3px]"
                                style={{ flex: right }}
                            />
                        ) : null}
                    </>
                )}
            </View>
        </View>
    );
}

export type { StatSplitProps };
export { StatSplit };
