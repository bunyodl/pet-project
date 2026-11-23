import { Link } from 'expo-router';
import { Pressable, View } from 'react-native';

import { formatEventDisplayName, useEventDateTime } from '@/entities/event';

import { getValidImageSrc } from '@/shared/lib/images/get-valid-image-src';
import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar';
import { Card } from '@/shared/ui/card';
import { Separator } from '@/shared/ui/separator';
import { Text } from '@/shared/ui/text';

import type { FightFighterCardResponse } from '../../types/fight-fighter-card-response.type';
import type { ScheduledFighterFightResponse } from '../../types/fighting-record-details-response.type';

interface FighterDetailsScheduledFightProps {
    scheduledFight: ScheduledFighterFightResponse;
    currentFighterId: number;
}

function getRoundsLabel(rounds: string | null): string | null {
    if (!rounds || rounds.trim() === '') return null;
    return rounds === '1' ? '1 round' : `${rounds} rounds`;
}

export function FighterDetailsScheduledFight({
    scheduledFight,
    currentFighterId,
}: FighterDetailsScheduledFightProps) {
    const opponentCard =
        scheduledFight.fighter1Card.id === currentFighterId
            ? scheduledFight.fighter2Card
            : scheduledFight.fighter1Card;

    const formattedDateTime =
        useEventDateTime({
            date: scheduledFight.date,
            time: scheduledFight.time,
            startsAt: scheduledFight.startsAt,
        }) ?? 'Date TBA';

    const trimmedTitle = scheduledFight.title?.trim();
    const fightTypeLabel = scheduledFight.isForTitle
        ? (trimmedTitle ??
          `${scheduledFight.weightClass ?? ''} Championship`.trim())
        : (scheduledFight.weightClass ?? '');
    const roundsLabel = getRoundsLabel(scheduledFight.rounds);

    return (
        <Card className="border-line-1 bg-surface-2 relative w-full flex-col gap-0 overflow-hidden p-3 pl-8 shadow-none">
            <View className="bg-primary absolute top-3 left-0 h-[58px] w-6 items-center justify-center rounded-r-[17px]">
                <Text className="text-background text-sm font-bold">VS</Text>
            </View>

            <View className="flex-row items-center gap-3">
                <ScheduledFightOpponent opponent={opponentCard} />
            </View>

            <Separator className="my-2.5" />

            <View className="flex-col">
                <Link href={`/events/${scheduledFight.eventSlug}`} asChild>
                    <Pressable role="link">
                        <Text className="text-secondary text-sm font-bold">
                            {formatEventDisplayName({
                                name: scheduledFight.eventName,
                                title: scheduledFight.eventTitle,
                            })}
                        </Text>
                    </Pressable>
                </Link>
                <Text className="text-secondary text-xs leading-normal font-normal">
                    {formattedDateTime}
                </Text>
            </View>

            <Separator className="my-2.5" />

            <View className="flex-col">
                <Text className="text-secondary text-sm font-semibold">
                    {fightTypeLabel}
                </Text>
                {roundsLabel && (
                    <Text className="text-secondary/50 text-xs font-medium">
                        {roundsLabel}
                    </Text>
                )}
            </View>
        </Card>
    );
}

function ScheduledFightOpponent({
    opponent,
}: {
    opponent: FightFighterCardResponse;
}) {
    const imageSrc = getValidImageSrc(opponent.fightPicURI);

    return (
        <Link href={`/fighters/${opponent.slug}`} asChild>
            <Pressable role="link" className="flex-row items-center gap-3">
                <Avatar className="size-[60px]">
                    {imageSrc && (
                        <AvatarImage src={imageSrc} alt={opponent.fullName} />
                    )}
                    <AvatarFallback
                        className="bg-avatar-fallback-bg"
                        textClassName="text-sm font-semibold"
                    >
                        {initialsFormatter(opponent.fullName)}
                    </AvatarFallback>
                </Avatar>

                <View className="flex-col gap-1">
                    {opponent.nickname && (
                        <Text className="text-tone-1 text-xs leading-none font-semibold">
                            {`"${opponent.nickname}"`}
                        </Text>
                    )}
                    <Text className="text-secondary text-sm leading-none font-bold">
                        {opponent.fullName}
                    </Text>
                </View>
            </Pressable>
        </Link>
    );
}
