import { ScrollView } from 'react-native';

import { Skeleton } from '@/shared/ui/skeleton';

import { SKELETON_CARDS } from '../config/fighting-this-week-config';

export function FightingThisWeekLoading() {
    return (
        <ScrollView
            horizontal
            scrollEnabled={false}
            aria-busy
            aria-label="Loading this week's fighters"
            showsHorizontalScrollIndicator={false}
            contentContainerClassName="gap-3 px-4"
        >
            {SKELETON_CARDS.map(item => (
                <Skeleton key={item} className="h-52.5 w-37.5 rounded-xl" />
            ))}
        </ScrollView>
    );
}
