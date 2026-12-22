import { View } from 'react-native';

import type { AfterFightCard } from '@/shared/api/mock/round-scoring/round-scoring';
import { Button } from '@/shared/ui/button';
import { Tag } from '@/shared/ui/tag';
import { Text } from '@/shared/ui/text';

import { AFTER_TAG } from '../config/score-fight';
import type { ScoreDraft } from '../types/score-draft.type';
import type { ScoreFightFighter } from '../types/score-fight.type';
import { CardRows } from './card-rows';

type LockedCardViewProps = {
    card: AfterFightCard;
    fighters: readonly [ScoreFightFighter, ScoreFightFighter];
    scoreDraft: ScoreDraft;
    onBack: () => void;
};

export function LockedCardView({
    card,
    fighters,
    scoreDraft,
    onBack,
}: LockedCardViewProps) {
    return (
        <>
            <View className="flex-row items-center justify-between gap-3">
                <Text role="heading" className="text-[22px] font-bold">
                    Card Locked
                </Text>
                <Tag variant="blue" label={AFTER_TAG} />
            </View>
            <View className="gap-2.5">
                <CardRows
                    card={card}
                    fighters={fighters}
                    scoreDraft={scoreDraft}
                />
            </View>
            <Button variant="ink" className="h-13" onPress={onBack}>
                Back to the Fight
            </Button>
        </>
    );
}
