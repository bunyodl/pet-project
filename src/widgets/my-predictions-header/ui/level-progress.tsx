import { View } from 'react-native';

import type { PredictionProfile } from '@/entities/prediction';

import { buildLevelLines } from '../lib/build-level-lines';
import { LevelBar } from './level-bar';
import { LevelLineRow } from './level-line-row';

export function LevelProgress({ profile }: { profile: PredictionProfile }) {
    const lines = buildLevelLines(profile);

    return (
        <View aria-label="Level progress" className="mx-4 mt-5 gap-2">
            <LevelLineRow left={lines.current} right={lines.next} />
            <LevelBar percent={lines.percent} label="Level progress" />
            <LevelLineRow left={lines.earned} right={lines.target} />
        </View>
    );
}
