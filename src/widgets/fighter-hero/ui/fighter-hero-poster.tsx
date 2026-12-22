import { ChevronLeft, Share2 } from 'lucide-react-native';
import { Share, View } from 'react-native';

import type { FighterProfileResponse } from '@/entities/fighter';

import { EventPoster } from '@/shared/ui/event-poster';
import { IconButton } from '@/shared/ui/icon-button';
import { useSafeTopHeight } from '@/shared/ui/safe-top';

import { SQUARE_CORNERS } from '../config/square-corners';
import { buildShareUrl } from '../lib/build-share-url';
import { getGhostSurname } from '../lib/get-ghost-surname';
import { useBackOrHome } from '../model/hooks/use-back-or-home';

const POSTER_PADDING = 16;

export function FighterHeroPoster({
    profile,
}: {
    profile: FighterProfileResponse;
}) {
    const goBack = useBackOrHome();
    const topOffset = useSafeTopHeight() - POSTER_PADDING;

    return (
        <EventPoster
            size="hero"
            title={getGhostSurname(profile)}
            imageUri={profile.profilePicURI ?? profile.fightPicURI}
            className={SQUARE_CORNERS}
        >
            <View
                className="w-full flex-row items-center justify-between"
                style={{ marginTop: topOffset }}
            >
                <IconButton
                    variant="dark"
                    icon={ChevronLeft}
                    label="Back"
                    onPress={goBack}
                />
                <IconButton
                    variant="dark"
                    icon={Share2}
                    label="Share"
                    onPress={() => {
                        void Share.share({
                            message: buildShareUrl(profile.slug),
                        });
                    }}
                />
            </View>
        </EventPoster>
    );
}
