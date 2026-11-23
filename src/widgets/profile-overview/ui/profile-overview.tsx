import type { ReactNode } from 'react';
import { View } from 'react-native';

import {
    PREDICTION_PROFILE_DEFAULTS,
    useGetUserPredictionProfile,
} from '@/entities/prediction';
import { OctagonAvatar, useGetCurrentUser } from '@/entities/user';

import { ProfileLevelSection } from './profile-level-section';
import { ProfileStatsSection } from './profile-stats-section';
import { ProfileUserInfo } from './profile-user-info';
import { ProfileWinStreakBadge } from './profile-win-streak-badge';

interface ProfileOverviewProps {
    footer?: ReactNode;
}

const AVATAR_SIZE = 70;
const AVATAR_RAISE_RATIO = 0.22;
const AVATAR_RAISE = -AVATAR_RAISE_RATIO * AVATAR_SIZE;

export function ProfileOverview({ footer }: ProfileOverviewProps) {
    const { data: predictionData } = useGetUserPredictionProfile();
    const { data: currentUser } = useGetCurrentUser();

    const profile = predictionData?.profile ?? PREDICTION_PROFILE_DEFAULTS;
    const username =
        predictionData?.user?.username ?? currentUser?.username ?? 'User';
    const avatarUrl = currentUser?.image ?? null;

    return (
        <View className="border-border bg-surface-2 relative overflow-visible rounded-2xl border px-4 pt-3 pb-0">
            <View
                className="absolute top-0 left-4 z-10"
                style={{ transform: [{ translateY: AVATAR_RAISE }] }}
            >
                <OctagonAvatar
                    size="profileOverview"
                    username={username}
                    avatarUrl={avatarUrl}
                />
                {profile.currentWinStreak > 0 ? (
                    <View className="absolute -right-10 -bottom-2 -left-10 z-20 items-center">
                        <ProfileWinStreakBadge
                            count={profile.currentWinStreak}
                        />
                    </View>
                ) : null}
            </View>
            <View className="flex-row items-center gap-4">
                <View className="w-[70px] shrink-0" aria-hidden />
                <ProfileUserInfo username={username} tier={profile.tier} />
            </View>
            <View className="mt-6 flex-col gap-5">
                <ProfileLevelSection profile={profile} />
                <ProfileStatsSection profile={profile} />
            </View>
            {footer ? <View className="mt-5 w-full pt-4">{footer}</View> : null}
        </View>
    );
}
