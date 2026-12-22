import type { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { DateTile } from '@/shared/ui/date-tile';
import { EventPoster, type EventPosterSize } from '@/shared/ui/event-poster';
import { Text } from '@/shared/ui/text';

const IMAGE_URI = 'https://picsum.photos/seed/greyball/800/600';
const SIZES: EventPosterSize[] = ['hero', 'card', 'next', 'thumb', 'tile'];

function Section({ title, children }: { title: string; children: ReactNode }) {
    return (
        <View className="gap-3">
            <Text className="text-card-title font-semibold">{title}</Text>
            {children}
        </View>
    );
}

function Chip() {
    return (
        <View className="bg-on-dark-fill h-7 justify-center rounded-full px-3">
            <Text className="text-on-dark text-micro font-semibold">
                Featured · Main Event
            </Text>
        </View>
    );
}

export default function KitPoster() {
    const insets = useSafeAreaInsets();

    return (
        <ScrollView
            className="bg-background flex-1"
            contentContainerClassName="gap-8 px-4"
            contentContainerStyle={{
                paddingTop: insets.top + 16,
                paddingBottom: insets.bottom + 32,
            }}
        >
            <Section title="Fallback (no image)">
                {SIZES.map(size => (
                    <View key={size} className="gap-1">
                        <Text className="text-micro text-text-muted">
                            {size}
                        </Text>
                        <EventPoster title="Gut Check 42" size={size} />
                    </View>
                ))}
            </Section>
            <Section title="With image">
                {SIZES.map(size => (
                    <View key={size} className="gap-1">
                        <Text className="text-micro text-text-muted">
                            {size}
                        </Text>
                        <EventPoster
                            title="Gut Check 42"
                            size={size}
                            imageUri={IMAGE_URI}
                        />
                    </View>
                ))}
            </Section>
            <Section title="Chips on top (card, fallback and image)">
                <EventPoster title="Gut Check 42" size="card">
                    <Chip />
                </EventPoster>
                <EventPoster
                    title="Gut Check 42"
                    size="card"
                    imageUri={IMAGE_URI}
                >
                    <Chip />
                </EventPoster>
            </Section>
            <Section title="Date tile (xl 84, lg 64, sm 48)">
                <View className="flex-row items-center gap-4">
                    <DateTile month="NOV" day="28" size="xl" />
                    <DateTile month="DEC" day="05" size="xl" />
                    <DateTile month="NOV" day="28" size="lg" />
                    <DateTile month="DEC" day="05" size="lg" />
                    <DateTile month="NOV" day="28" size="sm" />
                    <DateTile month="DEC" day="12" size="sm" />
                </View>
            </Section>
        </ScrollView>
    );
}
