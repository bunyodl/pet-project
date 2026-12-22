import { View } from 'react-native';

import { FollowAction, type FollowGuard } from '@/features/follow';

import type {
    FighterProfileResponse,
    FightingRecordDetailsResponse,
} from '@/entities/fighter';

import { Text } from '@/shared/ui/text';
import { Typography } from '@/shared/ui/typography-comp';

import { joinParts } from '../lib/join-parts';
import { FighterHeroPoster } from './fighter-hero-poster';

type FighterHeroProps = {
    profile: FighterProfileResponse;
    record: FightingRecordDetailsResponse | undefined;
    guard: FollowGuard;
};

export function FighterHero({ profile, record, guard }: FighterHeroProps) {
    const line = joinParts([record?.weightClass, profile.region]);

    return (
        <View>
            <FighterHeroPoster profile={profile} />
            <View className="gap-3.5 px-4 pt-5.5">
                <View className="gap-1">
                    {profile.nickname ? (
                        <Text className="text-body text-primary-text font-semibold">
                            {`“${profile.nickname}”`}
                        </Text>
                    ) : null}
                    <Typography
                        variant="page-title"
                        role="heading"
                        aria-level={1}
                        className="text-ink"
                    >
                        {profile.fullName}
                    </Typography>
                    {line ? (
                        <Text className="text-body text-text-muted">
                            {line}
                        </Text>
                    ) : null}
                </View>
                <FollowAction
                    kind="fighter"
                    slug={profile.slug}
                    name={profile.fullName}
                    meta={joinParts([
                        record?.weightClass,
                        record?.organizationName,
                    ])}
                    avatarUri={profile.profilePicURI ?? profile.fightPicURI}
                    size="profile"
                    guard={guard}
                />
            </View>
        </View>
    );
}
