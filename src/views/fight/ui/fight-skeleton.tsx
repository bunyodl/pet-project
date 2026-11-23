import { ScrollView } from 'react-native';

import { FightHeaderSkeleton } from '@/widgets/fight-header';

import { Skeleton } from '@/shared/ui/skeleton';

export function FightSkeleton() {
    return (
        <ScrollView
            aria-busy
            aria-label="Loading fight"
            className="bg-background"
            contentContainerClassName="pb-10"
        >
            <FightHeaderSkeleton />
            <Skeleton className="mx-4 mt-5 h-52 rounded-xl" />
            <Skeleton className="mx-4 mt-6 h-52 rounded-xl" />
        </ScrollView>
    );
}
