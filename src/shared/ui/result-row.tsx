import { Pressable, View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Card } from '@/shared/ui/card';
import { Text } from '@/shared/ui/text';

const PICK_SPOKEN = {
    right: ', your pick was right',
    wrong: ', your pick was wrong',
} as const;

type ResultRowProps = {
    label: string;
    winnerName: string;
    loserName: string;
    method: string;
    draw?: boolean;
    pick?: 'right' | 'wrong';
    onPress?: () => void;
    className?: string;
};

function ResultRow({
    label,
    winnerName,
    loserName,
    method,
    draw,
    pick,
    onPress,
    className,
}: ResultRowProps) {
    return (
        <Pressable
            role="link"
            aria-label={`${label}: ${winnerName} ${draw ? 'versus' : 'beat'} ${loserName}, ${method}${pick ? PICK_SPOKEN[pick] : ''}`}
            onPress={onPress}
            className={cn('active:opacity-70', className)}
        >
            <Card className="gap-2">
                <Text className="text-micro text-text-muted text-center font-semibold">
                    {label}
                </Text>
                <View className="flex-row items-center justify-between gap-2">
                    <View className="flex-1 flex-row items-center gap-1.5">
                        <Text
                            numberOfLines={1}
                            className={cn(
                                'text-body-lg text-ink shrink',
                                draw ? 'font-medium' : 'font-bold',
                            )}
                        >
                            {winnerName}
                        </Text>
                        {draw ? null : (
                            <View
                                aria-label="Winner"
                                className="bg-win-bg h-5.5 justify-center rounded-sm px-2"
                            >
                                <Text className="text-tab-label text-win font-bold tracking-[0.3px]">
                                    W
                                </Text>
                            </View>
                        )}
                    </View>
                    <Text className="text-caption text-text-muted font-semibold">
                        VS
                    </Text>
                    <Text
                        numberOfLines={1}
                        className={cn(
                            'text-body-lg flex-1 text-right font-medium',
                            draw ? 'text-ink' : 'text-text-muted',
                        )}
                    >
                        {loserName}
                    </Text>
                </View>
                <View className="flex-row items-center justify-between gap-2">
                    <Text className="text-caption text-text-secondary shrink">
                        {method}
                    </Text>
                    {pick ? (
                        <Text
                            className={cn(
                                'text-caption shrink-0 font-semibold',
                                pick === 'right' ? 'text-win' : 'text-loss',
                            )}
                        >
                            {pick === 'right' ? 'Your pick ✓' : 'Your pick ✗'}
                        </Text>
                    ) : null}
                </View>
            </Card>
        </Pressable>
    );
}

export type { ResultRowProps };
export { ResultRow };
