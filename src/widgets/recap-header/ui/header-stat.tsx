import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

import { NUMBER_POP } from '../config/recap-header-config';
import { PopIn } from './pop-in';

type HeaderStatProps = {
    value: string;
    caption: string | null;
    delayMs: number;
    valueClassName: string;
    end?: boolean;
};

export function HeaderStat({
    value,
    caption,
    delayMs,
    valueClassName,
    end = false,
}: HeaderStatProps) {
    return (
        <View className={end ? 'items-end' : 'items-start'}>
            <PopIn durationMs={NUMBER_POP.durationMs} delayMs={delayMs}>
                <Text className={cn('font-display', valueClassName)}>
                    {value}
                </Text>
            </PopIn>
            {caption ? (
                <Text className="text-body-sm text-on-dark-muted">
                    {caption}
                </Text>
            ) : null}
        </View>
    );
}
