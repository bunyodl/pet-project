import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

import type { BoutRowData } from '../types/bout-row.type';

export function BoutRow({ row }: { row: BoutRowData }) {
    return (
        <View className="border-divider min-h-[52px] flex-row items-center gap-3 border-b">
            <View
                aria-label={row.right ? 'Right pick' : 'Wrong pick'}
                className={cn(
                    'size-7 items-center justify-center rounded-full',
                    row.right ? 'bg-win-bg' : 'bg-loss-bg',
                )}
            >
                <Text
                    aria-hidden
                    className={cn(
                        'text-caption font-bold',
                        row.right ? 'text-win' : 'text-loss',
                    )}
                >
                    {row.right ? '✓' : '✕'}
                </Text>
            </View>
            <View className="flex-1 gap-px">
                <Text className="text-body-sm text-ink font-semibold">
                    {row.pick}
                </Text>
                <Text className="text-micro text-text-muted">{row.result}</Text>
            </View>
            <Text
                className={cn(
                    'text-body-sm font-bold',
                    row.right ? 'text-win' : 'text-text-muted',
                )}
            >
                {row.xp}
            </Text>
        </View>
    );
}
