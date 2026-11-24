import { View } from 'react-native';

import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';

import { WEIGHT_CLASSES } from '../config/explore-config';
import { SectionTitle } from './section-title';
import { WeightClassChip } from './weight-class-chip';

export function WeightClassSection() {
    return (
        <FeatureGate name="rankings">
            <View className="gap-3.5 px-4 pt-8">
                <SectionTitle title="Browse by Weight Class" />
                <View className="flex-row flex-wrap gap-2">
                    {WEIGHT_CLASSES.map(weightClass => (
                        <WeightClassChip
                            key={weightClass}
                            weightClass={weightClass}
                        />
                    ))}
                </View>
            </View>
        </FeatureGate>
    );
}
