import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Skeleton } from '@/shared/ui/skeleton';

import {
    HEADER_CORNER,
    HEADER_SKELETON_BLOCK,
} from '../config/fight-header-style';
import { FightFighterPlaceholder } from './fight-fighter-placeholder';

export function FightHeaderSkeleton() {
    return (
        <View
            aria-busy
            aria-label="Loading fight"
            className={cn('bg-navy gap-4.5 px-4 pt-14 pb-6', HEADER_CORNER)}
        >
            <View className="flex-row items-center justify-between">
                <Skeleton
                    className={cn(
                        HEADER_SKELETON_BLOCK,
                        'size-11 rounded-full',
                    )}
                />
                <Skeleton
                    className={cn(
                        HEADER_SKELETON_BLOCK,
                        'size-11 rounded-full',
                    )}
                />
            </View>
            <Skeleton
                className={cn(HEADER_SKELETON_BLOCK, 'h-3 w-56 self-center')}
            />
            <View className="flex-row items-center gap-2">
                <FightFighterPlaceholder />
                <Skeleton className={cn(HEADER_SKELETON_BLOCK, 'h-10 w-14')} />
                <FightFighterPlaceholder />
            </View>
            <Skeleton
                className={cn(
                    HEADER_SKELETON_BLOCK,
                    'rounded-pill h-8 w-44 self-center',
                )}
            />
        </View>
    );
}
