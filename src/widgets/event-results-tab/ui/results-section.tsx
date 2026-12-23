import { View } from 'react-native';

import type { UserEventPrediction } from '@/entities/prediction';

import { Typography } from '@/shared/ui/typography-comp';

import { SECTION_TITLES } from '../config/result-sections';
import type { ResultSection } from '../lib/get-finished-sections';
import { getPickStatus } from '../lib/get-pick-status';
import { getResultLabel } from '../lib/get-result-label';
import { ResultBout } from './result-bout';

interface ResultsSectionProps {
    section: ResultSection;
    predictions: UserEventPrediction[] | undefined;
}

export function ResultsSection({ section, predictions }: ResultsSectionProps) {
    return (
        <View className="gap-2.5 pt-5.5">
            <Typography variant="label-caps" role="heading" aria-level={2}>
                {SECTION_TITLES[section.cardType] ?? section.cardType}
            </Typography>
            {section.fights.map(fight => (
                <ResultBout
                    key={fight.id}
                    fight={fight}
                    label={getResultLabel(fight)}
                    pick={getPickStatus(fight, predictions)}
                />
            ))}
        </View>
    );
}
