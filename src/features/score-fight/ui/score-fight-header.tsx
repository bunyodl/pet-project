import { View } from 'react-native';

import { Text } from '@/shared/ui/text';

import { HEADER_CAPTION_CLASS, HEADER_TITLE_CLASS } from '../config/score-fight';
import type { ScoreFightFighter } from '../types/score-fight.type';

interface ScoreFightHeaderProps {
    fighters: readonly [ScoreFightFighter, ScoreFightFighter];
    title: string;
}

export function ScoreFightHeader({ fighters: [left, right], title }: ScoreFightHeaderProps) {
    return (
        <View className="gap-0.5">
            <Text className={HEADER_CAPTION_CLASS}>{`${left.name} vs. ${right.name}`}</Text>
            <Text role="heading" className={HEADER_TITLE_CLASS}>
                {title}
            </Text>
        </View>
    );
}
