import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';

import { WrappedEntrance } from '../wrapped-entrance';

type WrappedBarProps = {
    percent: number;
    delay: number;
    className?: string;
    fillClassName?: string;
};

export function WrappedBar({
    percent,
    delay,
    className,
    fillClassName,
}: WrappedBarProps) {
    const width = Math.min(100, Math.max(0, percent));

    return (
        <View
            className={cn(
                'bg-on-dark/15 h-2 overflow-hidden rounded-xs',
                className,
            )}
        >
            <WrappedEntrance kind="grow" delay={delay} className="h-full">
                <View
                    className={cn('bg-on-dark h-full', fillClassName)}
                    style={{ width: `${width}%` }}
                />
            </WrappedEntrance>
        </View>
    );
}
