import { Link } from 'expo-router';
import { Pressable, View } from 'react-native';

import { routes } from '@/shared/config/routes';
import { getValidImageSrc } from '@/shared/lib/images/get-valid-image-src';
import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';
import type { ScheduledFighterFightResponse } from '@/shared/types/fight/fighting-record-details-response.type';
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar';
import { Text } from '@/shared/ui/text';

import { formatNextFightLine } from '../lib/format-next-fight-line';
import { getDaysLabel } from '../lib/get-days-label';
import { getFightStart } from '../lib/get-fight-start';

type NextFightCardProps = {
    fight: ScheduledFighterFightResponse;
    fighterId: number;
    now: number;
};

export function NextFightCard({ fight, fighterId, now }: NextFightCardProps) {
    const opponent =
        fight.fighter1Card.id === fighterId
            ? fight.fighter2Card
            : fight.fighter1Card;
    const photo = getValidImageSrc(opponent.fightPicURI);
    const start = getFightStart(fight);

    return (
        <View className="gap-3">
            <Text className="text-card-title text-ink font-semibold">
                Next Fight
            </Text>
            <Link href={routes.event(fight.eventSlug)} asChild>
                <Pressable
                    role="link"
                    aria-label={`Next fight against ${opponent.fullName}, ${fight.eventName}`}
                    className="bg-navy greyball-border min-h-11 flex-row items-center gap-3.5 rounded-none p-4 active:opacity-90"
                >
                    <Avatar>
                        {photo ? (
                            <AvatarImage src={photo} alt={opponent.fullName} />
                        ) : null}
                        <AvatarFallback
                            className="bg-on-dark-fill"
                            textClassName="text-on-dark"
                        >
                            {initialsFormatter(opponent.fullName)}
                        </AvatarFallback>
                    </Avatar>
                    <View className="min-w-0 flex-1 gap-0.5">
                        <Text
                            numberOfLines={1}
                            className="text-body-lg text-on-dark font-semibold"
                        >
                            {`vs. ${opponent.fullName}`}
                        </Text>
                        {start ? (
                            <Text
                                numberOfLines={1}
                                className="text-caption text-on-dark-muted"
                            >
                                {formatNextFightLine(fight.eventName, start)}
                            </Text>
                        ) : null}
                    </View>
                    {start ? (
                        <View className="bg-on-dark-fill rounded-[10px] px-2.5 py-2">
                            <Text className="font-display text-caption text-on-dark font-bold">
                                {getDaysLabel(start, now)}
                            </Text>
                        </View>
                    ) : null}
                </Pressable>
            </Link>
        </View>
    );
}
