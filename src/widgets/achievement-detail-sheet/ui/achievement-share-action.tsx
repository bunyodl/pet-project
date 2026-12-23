import { OffscreenShareCard, useShareImage } from '@/features/share-card';

import { rarityPlayersLabel } from '@/shared/api/mock/achievement-unlock/rarity-share-label';
import type { AchievementEntry } from '@/shared/api/mock/achievements/achievements';
import { Button } from '@/shared/ui/button';

import { SHARE_LABEL } from '../config/sheet-config';

export function AchievementShareAction({ entry }: { entry: AchievementEntry }) {
    const image = useShareImage('achievement', {
        name: entry.name,
        icon: entry.icon,
        rarity: entry.rarity,
        rarityLine: rarityPlayersLabel(entry.rarity, entry.holderShare),
    });

    return (
        <>
            <OffscreenShareCard image={image} />
            <Button
                variant="outline"
                shape="default"
                className="rounded-lg px-4.5"
                loading={image.sharing}
                onPress={() => void image.share()}
            >
                {SHARE_LABEL}
            </Button>
        </>
    );
}
