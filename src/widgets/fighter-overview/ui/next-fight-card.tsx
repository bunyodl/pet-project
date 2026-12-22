import { Link } from 'expo-router';
import { Pressable, View } from 'react-native';

import type { ScheduledFighterFightResponse } from '@/entities/fighter';

import { routes } from '@/shared/config/routes';
import { useNow } from '@/shared/hooks/use-now';
import { getValidImageSrc } from '@/shared/lib/images/get-valid-image-src';
import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar';
import { Text } from '@/shared/ui/text';

import { formatNextFightLine } from '../lib/format-next-fight-line';
import { getDaysLabel } from '../lib/get-days-label';

const COUNTDOWN_STEP_MS = 60_000;

type NextFightCardProps = {
    fight: ScheduledFighterFightResponse;
    fighterId: number;
};

export function NextFightCard({ fight, fighterId }: NextFightCardProps) {
    const now = useNow(COUNTDOWN_STEP_MS);
    const opponent =
        fight.fighter1Card.id === fighterId
            ? fight.fighter2Card
            : fight.fighter1Card;
    const photo = getValidImageSrc(opponent.fightPicURI);
    const days = getDaysLabel(fight.startsAt, fight.date, now);

    return (
        <Link href={routes.event(fight.eventSlug)} asChild>
            <Pressable
                role="link"
                aria-label={`Next fight against ${opponent.fullName}, ${fight.eventName}`}
                className="bg-navy min-h-11 gap-3 rounded-xl p-4 active:opacity-90"
            >
                <Text className="text-micro text-primary-on-dark font-semibold uppercase">
                    Next Fight
                </Text>
                <View className="flex-row items-center gap-3">
                    <Avatar>
                        {photo ? (
                            <AvatarImage src={photo} alt={opponent.fullName} />
                        ) : null}
                        <AvatarFallback>
                            {initialsFormatter(opponent.fullName)}
                        </AvatarFallback>
                    </Avatar>
                    <View className="min-w-0 flex-1 gap-0.5">
                        <Text
                            numberOfLines={1}
                            className="text-body-lg text-on-dark font-bold"
                        >
                            {`vs. ${opponent.fullName}`}
                        </Text>
                        <Text
                            numberOfLines={1}
                            className="text-caption text-on-dark-muted"
                        >
                            {formatNextFightLine(fight)}
                        </Text>
                    </View>
                    {days ? (
                        <View className="bg-on-dark-fill rounded-pill px-3 py-1.5">
                            <Text className="text-caption text-on-dark font-semibold">
                                {days}
                            </Text>
                        </View>
                    ) : null}
                </View>
            </Pressable>
        </Link>
    );
}
