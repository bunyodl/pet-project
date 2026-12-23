import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { RARITY_CLASSES, type Rarity } from '@/shared/ui/achievement-badge-palette';
import { Text } from '@/shared/ui/text';

interface AchievementBadgeTierProps {
    tier: string;
    rarity: Rarity;
    size: number;
}

function AchievementBadgeTier({ tier, rarity, size }: AchievementBadgeTierProps) {
    const chip = Math.round(size * 0.3);
    return (
        <View
            aria-hidden
            className={cn(
                'border-on-dark rounded-pill absolute -right-1 -bottom-1 items-center justify-center border-2 px-1',
                RARITY_CLASSES[rarity].chip,
            )}
            style={{ minWidth: chip, height: chip }}
        >
            <Text
                className="text-on-dark font-bold"
                style={{
                    fontSize: Math.round(size * 0.14),
                    lineHeight: Math.round(size * 0.18),
                }}
            >
                {tier}
            </Text>
        </View>
    );
}

export { AchievementBadgeTier };
