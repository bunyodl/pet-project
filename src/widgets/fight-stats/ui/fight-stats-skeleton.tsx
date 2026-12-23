import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Skeleton } from '@/shared/ui/skeleton';

import { FIGHT_STAT_KEYS } from '../config/fight-stats';
import { FightStatsHeading } from './fight-stats-heading';

interface FightStatsSkeletonProps {
    className?: string;
}

export function FightStatsSkeleton({ className }: FightStatsSkeletonProps) {
    return (
        <View aria-busy className={cn('gap-2.5', className)}>
            <FightStatsHeading />
            <View className="mx-4 gap-2">
                <Skeleton className="h-9 w-40 rounded-full" />
                {FIGHT_STAT_KEYS.map(key => (
                    <Skeleton key={key} className="h-10 w-full rounded-xs" />
                ))}
            </View>
        </View>
    );
}
