import { Pressable, ScrollView, View } from 'react-native';

import { useRecentViews } from '@/features/recently-viewed';

import { Text } from '@/shared/ui/text';

import { RecentViewChip } from './recent-view-chip';
import { SectionTitle } from './section-title';

export function RecentViewsSection() {
    const { views, clear } = useRecentViews();

    if (views.length === 0) return null;

    return (
        <View className="gap-3.5 pt-8">
            <View className="min-h-11 flex-row items-center justify-between px-4">
                <SectionTitle title="Recently Viewed" />
                <Pressable
                    role="button"
                    aria-label="Clear recently viewed"
                    hitSlop={8}
                    onPress={clear}
                    className="min-h-11 justify-center active:opacity-70"
                >
                    <Text className="text-body-sm text-primary font-medium">
                        Clear
                    </Text>
                </Pressable>
            </View>
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                className="grow-0"
                contentContainerClassName="gap-3 px-4"
            >
                {views.map(view => (
                    <RecentViewChip
                        key={`${view.kind}:${view.slug}`}
                        view={view}
                    />
                ))}
            </ScrollView>
        </View>
    );
}
