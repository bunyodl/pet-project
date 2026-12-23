import { View } from 'react-native';

import type { PredictionProfile } from '@/entities/prediction';

import { HeaderSkeleton } from './header-skeleton';
import { LevelProgress } from './level-progress';
import { StatTrio } from './stat-trio';
import { TierBlock } from './tier-block';
import { TrophyCase } from './trophy-case';
import { YourPath } from './your-path';

interface MyPredictionsHeaderProps {
    profile: PredictionProfile | undefined;
}

export function MyPredictionsHeader({ profile }: MyPredictionsHeaderProps) {
    if (!profile) {
        return <HeaderSkeleton />;
    }

    return (
        <View>
            <TierBlock profile={profile} />
            <LevelProgress profile={profile} />
            <StatTrio profile={profile} />
            <YourPath tier={profile.tier} />
            <TrophyCase />
        </View>
    );
}
