import { OffscreenShareCard, useShareImage } from '@/features/share-card';

import type { AchievementUnlock } from '@/shared/api/mock/achievement-unlock/achievement-unlock';
import { rarityPlayersLabel } from '@/shared/api/mock/achievement-unlock/rarity-share-label';
import { Button } from '@/shared/ui/button';

type AchievementShareButtonProps = {
    achievement: AchievementUnlock;
    label: string;
};

export function AchievementShareButton({
    achievement,
    label,
}: AchievementShareButtonProps) {
    const image = useShareImage('achievement', {
        name: achievement.name,
        icon: achievement.icon,
        rarity: achievement.rarity,
        rarityLine: rarityPlayersLabel(
            achievement.rarity,
            achievement.holderShare,
        ),
    });

    return (
        <>
            <OffscreenShareCard image={image} />
            <Button
                variant="white"
                size="cta"
                loading={image.sharing}
                onPress={() => void image.share()}
            >
                {label}
            </Button>
        </>
    );
}
