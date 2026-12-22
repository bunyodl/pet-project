import { View } from 'react-native';

import { Text } from '@/shared/ui/text';

import type { ScoreFightFighter } from '../types/score-fight.type';

const CAPTION =
    'text-micro text-text-muted font-semibold tracking-[0.6px] uppercase';
const TITLE = 'text-[22px] font-bold leading-[1.2]';

type ScoreFightHeaderProps = {
    fighters: readonly [ScoreFightFighter, ScoreFightFighter];
    title: string;
};

export function ScoreFightHeader({
    fighters: [left, right],
    title,
}: ScoreFightHeaderProps) {
    return (
        <View className="gap-0.5">
            <Text className={CAPTION}>{`${left.name} vs. ${right.name}`}</Text>
            <Text role="heading" className={TITLE}>
                {title}
            </Text>
        </View>
    );
}
