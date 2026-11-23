import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Skeleton } from '@/shared/ui/skeleton';

import { HEADER_SKELETON_BLOCK } from '../config/fight-header-style';

export function FightFighterPlaceholder() {
    return (
        <View className="min-w-0 flex-1 items-center gap-2">
            <Skeleton
                className={cn(HEADER_SKELETON_BLOCK, 'size-19 rounded-full')}
            />
            <Skeleton className={cn(HEADER_SKELETON_BLOCK, 'h-4 w-24')} />
            <Skeleton className={cn(HEADER_SKELETON_BLOCK, 'h-3.5 w-12')} />
        </View>
    );
}
