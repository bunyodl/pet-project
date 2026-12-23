import { ScrollView, View } from 'react-native';

import { Skeleton } from '@/shared/ui/skeleton';

import { SKELETON_CARDS } from '../config/upcoming-events-config';

export function UpcomingEventsLoading() {
    return (
        <ScrollView
            horizontal
            scrollEnabled={false}
            aria-busy
            aria-label="Loading upcoming events"
            showsHorizontalScrollIndicator={false}
            contentContainerClassName="gap-3 px-4"
        >
            {SKELETON_CARDS.map(item => (
                <View key={item} className="w-62 gap-3">
                    <Skeleton className="greyball-border h-35 rounded-none" />
                    <View className="gap-1">
                        <Skeleton className="h-5 w-40" />
                        <Skeleton className="h-4 w-32" />
                    </View>
                </View>
            ))}
        </ScrollView>
    );
}
