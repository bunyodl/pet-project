import { View } from 'react-native';
import { Easing } from 'react-native-reanimated';

import { TierFloorMarker } from '@/features/xp-penalties';

import type { PredictionProfile } from '@/entities/prediction';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { Progress } from '@/shared/ui/progress';

import { buildLevelLines } from '../lib/build-level-lines';
import { LevelLineRow } from './level-line-row';

const FILL = { from: 0, duration: 1100, delay: 200, easing: Easing.bezier(0.2, 0.8, 0.2, 1) };

export function LevelProgress({ profile }: { profile: PredictionProfile }) {
    const lines = buildLevelLines(profile);

    return (
        <View aria-label="Level progress" className="mx-4 mt-5 gap-2">
            <LevelLineRow left={lines.current} right={lines.next} />
            <Progress value={lines.percent} {...FILL} aria-label="Level progress" />
            {isFeatureEnabled('penalties') ? (
                <TierFloorMarker tier={profile.tier} level={profile.level} />
            ) : null}
            <LevelLineRow left={lines.earned} right={lines.target} />
        </View>
    );
}
