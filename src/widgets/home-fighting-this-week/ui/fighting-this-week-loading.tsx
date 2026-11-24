import { ScrollView } from 'react-native';

import { Skeleton } from '@/shared/ui/skeleton';

const CARDS = Array.from({ length: 3 }, (_, index) => index);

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
            {CARDS.map(item => (
                <Skeleton key={item} className="h-52.5 w-37.5 rounded-xl" />
            ))}
        </ScrollView>
    );
}
