import ArrowLeft from 'lucide-react-native/icons/arrow-left';
import Share from 'lucide-react-native/icons/share';
import { Share as NativeShare, View } from 'react-native';

import type { FighterProfileResponse } from '@/entities/fighter';

import { reportError } from '@/shared/lib/error-reporter';
import { buildWebUrl } from '@/shared/lib/urls/build-web-url';
import type { FightingRecordDetailsResponse } from '@/shared/types/fight/fighting-record-details-response.type';
import { IconButton } from '@/shared/ui/icon-button';
import { PinnedBack } from '@/shared/ui/pinned-back';
import { useSafeTopHeight } from '@/shared/ui/safe-top';
import { showToast } from '@/shared/ui/show-toast';
import { Text } from '@/shared/ui/text';
import { Typography } from '@/shared/ui/typography-comp';

import { GHOST_SURNAME, HERO_FILL, HERO_NAME, HERO_NAME_MIN_SCALE } from '../config/hero-style';
import { getGhostSurname } from '../lib/get-ghost-surname';
import { joinParts } from '../lib/join-parts';
import { useBackOrHome } from '../model/hooks/use-back-or-home';
import { HeroPortrait } from './hero-portrait';

interface FighterHeroPosterProps {
    profile: FighterProfileResponse;
    record: FightingRecordDetailsResponse | undefined;
}

async function shareFighter(fighterSlug: string) {
    try {
        await NativeShare.share({ message: buildWebUrl('fighters', fighterSlug) });
    } catch (error) {
        reportError(error);
        showToast({ message: "Couldn't open sharing. Try again.", tone: 'loss' });
    }
}

export function FighterHeroPoster({ profile, record }: FighterHeroPosterProps) {
    const goBack = useBackOrHome();
    const topOffset = useSafeTopHeight();
    const line = joinParts([record?.weightClass, profile.region]);

    return (
        <View className={`${HERO_FILL} relative h-95 overflow-hidden`}>
            <Text aria-hidden className={`${GHOST_SURNAME} absolute bottom-10 -left-2 uppercase`}>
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
                <PinnedBack>
                    <IconButton icon={ArrowLeft} label="Back" onPress={goBack} />
                </PinnedBack>
                <IconButton
                    icon={Share}
                    label="Share"
                    onPress={() => void shareFighter(profile.slug)}
                />
            </View>
            <View className="absolute right-0 bottom-6 left-4 items-start gap-1.5">
                {profile.nickname ? (
                    <Text className="text-body-sm text-text-secondary max-w-50 font-medium">
                        {`“${profile.nickname}”`}
                    </Text>
                ) : null}
                <Typography
                    variant="page-title"
                    role="heading"
                    aria-level={1}
                    numberOfLines={2}
                    adjustsFontSizeToFit
                    minimumFontScale={HERO_NAME_MIN_SCALE}
                    className={`${HERO_NAME} text-ink`}
                >
                    {profile.fullName}
                </Typography>
                {line ? (
                    <Text className="text-body-sm text-text-secondary max-w-50">{line}</Text>
                ) : null}
            </View>
        </View>
    );
}
