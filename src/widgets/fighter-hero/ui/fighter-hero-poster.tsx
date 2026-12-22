import { ChevronLeft, Share2 } from 'lucide-react-native';
import { Share, View } from 'react-native';

import type { FighterProfileResponse } from '@/entities/fighter';

import type { FightingRecordDetailsResponse } from '@/shared/types/fight/fighting-record-details-response.type';
import { IconButton } from '@/shared/ui/icon-button';
import { useSafeTopHeight } from '@/shared/ui/safe-top';
import { Text } from '@/shared/ui/text';
import { Typography } from '@/shared/ui/typography-comp';

import { GHOST_SURNAME, HERO_FILL, HERO_NAME } from '../config/hero-style';
import { buildShareUrl } from '../lib/build-share-url';
import { getGhostSurname } from '../lib/get-ghost-surname';
import { joinParts } from '../lib/join-parts';
import { useBackOrHome } from '../model/hooks/use-back-or-home';
import { HeroPortrait } from './hero-portrait';

type FighterHeroPosterProps = {
    profile: FighterProfileResponse;
    record: FightingRecordDetailsResponse | undefined;
};

export function FighterHeroPoster({ profile, record }: FighterHeroPosterProps) {
    const goBack = useBackOrHome();
    const topOffset = useSafeTopHeight();
    const line = joinParts([record?.weightClass, profile.region]);

    return (
        <View className={`${HERO_FILL} relative h-95 overflow-hidden`}>
            <Text
                aria-hidden
                className={`${GHOST_SURNAME} absolute bottom-10 -left-2 uppercase`}
            >
                {getGhostSurname(profile)}
            </Text>
            <HeroPortrait
                imageUri={profile.profilePicURI ?? profile.fightPicURI}
                fullName={profile.fullName}
            />
            <View
                className="absolute inset-x-4 flex-row items-center justify-between"
                style={{ top: topOffset }}
            >
                <IconButton icon={ChevronLeft} label="Back" onPress={goBack} />
                <IconButton
                    icon={Share2}
                    label="Share"
                    onPress={() => {
                        void Share.share({
                            message: buildShareUrl(profile.slug),
                        });
                    }}
                />
            </View>
            <View className="absolute bottom-6 left-4 max-w-50 gap-1.5">
                {profile.nickname ? (
                    <Text className="text-body-sm text-text-secondary font-medium">
                        {`“${profile.nickname}”`}
                    </Text>
                ) : null}
                <Typography
                    variant="page-title"
                    role="heading"
                    aria-level={1}
                    className={`${HERO_NAME} text-ink`}
                >
                    {profile.fullName}
                </Typography>
                {line ? (
                    <Text className="text-body-sm text-text-secondary">
                        {line}
                    </Text>
                ) : null}
            </View>
        </View>
    );
}
