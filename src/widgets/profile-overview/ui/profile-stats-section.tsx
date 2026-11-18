import { View } from 'react-native';

import {
    formatAccuracy,
    formatRecord,
    type PredictionProfile,
} from '@/entities/prediction';
import { ProfileStatCard } from '@/entities/user';

interface ProfileStatsSectionProps {
    profile: PredictionProfile;
}

export function ProfileStatsSection({ profile }: ProfileStatsSectionProps) {
    return (
        <View className="w-full flex-row gap-3">
            <ProfileStatCard
                className="flex-1"
                label="Current Score"
                value={String(profile.totalXp)}
            />
            <ProfileStatCard
                className="flex-1"
                label="Record"
                value={formatRecord(profile.wins, profile.losses)}
            />
            <ProfileStatCard
                className="flex-1"
                label="Accuracy"
                value={formatAccuracy(profile.accuracy)}
            />
        </View>
    );
}
