import { Fragment, type ReactNode } from 'react';
import { RefreshControl, ScrollView } from 'react-native';

import { ProfileHeader } from '@/widgets/profile-header';
import { ProfileLists } from '@/widgets/profile-lists';
import { ProfilePredictionCard } from '@/widgets/profile-prediction-card';

import { WrappedProfileRow } from '@/features/wrapped';

import type { UserDetails } from '@/entities/user';

import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';
import { SafeTop } from '@/shared/ui/safe-top';

import { useProfileRefresh } from '../model/hooks/use-profile-refresh';

interface ProfileSection {
    key: string;
    render: (user: UserDetails) => ReactNode;
}

const PROFILE_SECTIONS: ProfileSection[] = [
    { key: 'header', render: user => <ProfileHeader user={user} /> },
    {
        key: 'predictions',
        render: () => (
            <FeatureGate name="myPredictions">
                <ProfilePredictionCard />
            </FeatureGate>
        ),
    },
    {
        key: 'wrapped',
        render: () => (
            <FeatureGate name="wrapped">
                <WrappedProfileRow />
            </FeatureGate>
        ),
    },
    { key: 'lists', render: () => <ProfileLists /> },
];

export function ProfileBody({ user }: { user: UserDetails }) {
    const { refreshing, onRefresh } = useProfileRefresh();

    return (
        <ScrollView
            className="bg-background"
            contentContainerClassName="pb-10"
            refreshControl={
                <RefreshControl
                    refreshing={refreshing}
                    onRefresh={onRefresh}
                    tintColorClassName="accent-primary"
                    colorsClassName="accent-primary"
                />
            }
        >
            <SafeTop />
            {PROFILE_SECTIONS.map(section => (
                <Fragment key={section.key}>{section.render(user)}</Fragment>
            ))}
        </ScrollView>
    );
}
