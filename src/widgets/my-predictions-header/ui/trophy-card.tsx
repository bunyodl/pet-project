import { Link } from 'expo-router';
import { Pressable } from 'react-native';

import type { AchievementEntry } from '@/shared/api/mock/achievements/achievements';
import { badgeRarity } from '@/shared/api/mock/achievements/badge-rarity';
import { formatHolderShare } from '@/shared/api/mock/achievements/holder-share';
import { routes } from '@/shared/config/routes';
import { AchievementBadge } from '@/shared/ui/achievement-badge';
import { Text } from '@/shared/ui/text';

import { TROPHY_BADGE_SIZE } from '../config/my-predictions-header-config';

export function TrophyCard({ entry }: { entry: AchievementEntry }) {
    return (
        <Link href={routes.achievements} asChild>
            <Pressable
                role="link"
                aria-label={entry.name}
                className="border-border flex-1 items-center gap-2 rounded-xl border px-1.5 py-3.5 active:opacity-70"
            >
                <AchievementBadge
                    icon={entry.icon}
                    rarity={badgeRarity(entry)}
                    size={TROPHY_BADGE_SIZE}
                    label={entry.name}
                />
                <Text className="text-caption text-ink text-center leading-[1.25] font-semibold">
                    {entry.name}
                </Text>
                <Text className="text-tab-label text-text-muted text-center">
                    {formatHolderShare(entry.holderShare)}
                </Text>
            </Pressable>
        </Link>
    );
}
