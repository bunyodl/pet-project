import { View } from 'react-native';

import type { PredictionTier } from '@/entities/prediction';

import { Typography } from '@/shared/ui/typography-comp';

import { ProfileTierLabel } from './profile-tier-label';

interface ProfileUserInfoProps {
    username: string;
    tier: PredictionTier;
}

export function ProfileUserInfo({ username, tier }: ProfileUserInfoProps) {
    return (
        <View className="min-w-0 flex-1 flex-row flex-wrap items-center justify-between gap-x-6 gap-y-1">
            <Typography as="h2" variant="h2" className="min-w-0 pb-0 text-left">
                {username}
            </Typography>
            <ProfileTierLabel tier={tier} />
        </View>
    );
}
