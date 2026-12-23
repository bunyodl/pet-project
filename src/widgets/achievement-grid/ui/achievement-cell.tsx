import { type ComponentRef, useRef } from 'react';
import { Pressable, type View } from 'react-native';

import type { AchievementEntry } from '@/shared/api/mock/achievements/achievements';
import { badgeRarity, isMasked } from '@/shared/api/mock/achievements/badge-rarity';
import { cn } from '@/shared/lib/class-names/cn';
import { AchievementBadge } from '@/shared/ui/achievement-badge';
import type { FocusTarget } from '@/shared/ui/overlay-layer';
import { Text } from '@/shared/ui/text';

import { BADGE_SIZE, MASKED_TITLE } from '../config/grid-config';
import { cellSubLine } from '../lib/cell-sub-line';

interface AchievementCellProps {
    entry: AchievementEntry;
    onPress: (id: string, opener: FocusTarget) => void;
}

export function AchievementCell({ entry, onPress }: AchievementCellProps) {
    const cellRef = useRef<ComponentRef<typeof View>>(null);
    const masked = isMasked(entry);
    const title = masked ? MASKED_TITLE : entry.name;
    const sub = cellSubLine(entry);

    return (
        <Pressable
            ref={cellRef}
            role="button"
            aria-label={`${masked ? 'Hidden achievement' : title}, ${sub.text}`}
            onPress={() => onPress(entry.id, cellRef)}
            className="flex-1 items-center gap-2 active:opacity-70"
        >
            <AchievementBadge
                icon={entry.icon}
                rarity={badgeRarity(entry)}
                size={BADGE_SIZE}
                label={title}
                tier={masked ? undefined : entry.tierLabel}
            />
            <Text className="text-caption text-center leading-tight font-semibold">{title}</Text>
            <Text
                className={cn(
                    'text-tab-label text-center',
                    sub.accent ? 'text-primary-text font-semibold' : 'text-text-muted',
                )}
            >
                {sub.text}
            </Text>
        </Pressable>
    );
}
