import { View } from 'react-native';

import { FollowAction, type FollowGuard } from '@/features/follow';

import type { FighterProfileResponse } from '@/entities/fighter';

import type { FightingRecordDetailsResponse } from '@/shared/types/fight/fighting-record-details-response.type';

import { joinParts } from '../lib/join-parts';
import { FighterHeroPoster } from './fighter-hero-poster';

type FighterHeroProps = {
    profile: FighterProfileResponse;
    record: FightingRecordDetailsResponse | undefined;
    guard: FollowGuard;
};

export function FighterHero({ profile, record, guard }: FighterHeroProps) {
    return (
        <View>
            <FighterHeroPoster profile={profile} record={record} />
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
                className="px-4 pt-5"
            />
        </View>
    );
}
