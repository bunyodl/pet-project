import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AchievementBadge } from '@/shared/ui/achievement-badge';
import { BADGE_ICONS, type BadgeIconName, RARITIES } from '@/shared/ui/achievement-badge-palette';
import { Button } from '@/shared/ui/button';
import { Text } from '@/shared/ui/text';

const SIZES = [28, 64, 112, 168];
const ICON_NAMES = Object.keys(BADGE_ICONS) as BadgeIconName[];

function SizeSection({ size }: { size: number }) {
    return (
        <View className="gap-3">
            <Text className="text-card-title font-semibold">{`Size ${size}`}</Text>
            <View className="flex-row flex-wrap items-end gap-4">
                {RARITIES.map(rarity => (
                    <AchievementBadge
                        key={rarity}
                        icon="trophy"
                        rarity={rarity}
                        size={size}
                        label={rarity}
                    />
                ))}
            </View>
        </View>
    );
}

function TierAndIconSections() {
    return (
        <>
            <View className="gap-3">
                <Text className="text-card-title font-semibold">Tier chip</Text>
                <View className="flex-row flex-wrap items-end gap-4">
                    {RARITIES.map(rarity => (
                        <AchievementBadge
                            key={rarity}
                            icon="medal"
                            rarity={rarity}
                            size={64}
                            tier="100"
                            label={rarity}
                        />
                    ))}
                </View>
            </View>
            <View className="gap-3">
                <Text className="text-card-title font-semibold">Icons</Text>
                <View className="flex-row flex-wrap gap-3">
                    {ICON_NAMES.map(name => (
                        <AchievementBadge
                            key={name}
                            icon={name}
                            rarity="epic"
                            size={56}
                            label={name}
                        />
                    ))}
                </View>
            </View>
        </>
    );
}

function EntranceSection() {
    const [plays, setPlays] = useState(0);
    return (
        <View className="items-start gap-3">
            <Text className="text-card-title font-semibold">Entrance</Text>
            <AchievementBadge
                key={plays}
                animate
                delay={200}
                icon="zap"
                rarity="epic"
                size={168}
                label="Giant Slayer"
            />
            <Button onPress={() => setPlays(plays + 1)}>Replay</Button>
        </View>
    );
}

export default function KitBadge() {
    const insets = useSafeAreaInsets();

    return (
        <ScrollView
            className="bg-background flex-1"
            contentContainerStyle={{
                paddingTop: insets.top + 16,
                paddingBottom: insets.bottom + 16,
                paddingHorizontal: 16,
                gap: 24,
            }}
        >
            {SIZES.map(size => (
                <SizeSection key={size} size={size} />
            ))}
            <TierAndIconSections />
            <EntranceSection />
        </ScrollView>
    );
}
