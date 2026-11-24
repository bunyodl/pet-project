import type { AchievementEntry } from '@/shared/api/mock/achievements/achievements';
import {
    badgeRarity,
    isMasked,
} from '@/shared/api/mock/achievements/badge-rarity';
import { formatHolderShare } from '@/shared/api/mock/achievements/holder-share';
import { AchievementBadge } from '@/shared/ui/achievement-badge';
import { Text } from '@/shared/ui/text';

import {
    BADGE_SIZE,
    MASKED_HINT,
    MASKED_TITLE,
    SHEET_TITLE_CLASS,
} from '../config/sheet-config';
import { rarityLabel } from '../lib/rarity-label';
import { RarityPill } from './rarity-pill';

export function SheetHeader({ entry }: { entry: AchievementEntry }) {
    const masked = isMasked(entry);
    const title = masked ? MASKED_TITLE : entry.name;

    return (
        <>
            <AchievementBadge
                icon={entry.icon}
                rarity={badgeRarity(entry)}
                size={BADGE_SIZE}
                label={title}
                tier={masked ? undefined : entry.tierLabel}
            />
            <RarityPill
                rarity={masked ? 'hidden' : entry.rarity}
                label={rarityLabel(entry)}
            />
            <Text role="heading" className={SHEET_TITLE_CLASS}>
                {title}
            </Text>
            <Text className="text-body text-text-secondary text-center">
                {masked ? MASKED_HINT : entry.rule}
            </Text>
            {masked ? null : (
                <Text className="text-caption text-text-muted">
                    {formatHolderShare(entry.holderShare)}
                </Text>
            )}
        </>
    );
}
