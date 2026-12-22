import { Link } from 'expo-router';
import { Pressable, View } from 'react-native';

import { routes } from '@/shared/config/routes';
import { Tag } from '@/shared/ui/tag';
import { Text } from '@/shared/ui/text';

import { formatShortDate } from '../lib/format-short-date';
import type { NextFight } from '../lib/get-next-fight';

type NextFightRowProps = {
    next: NextFight;
    fighterId: number;
};

export function NextFightRow({ next, fighterId }: NextFightRowProps) {
    const { fight, start } = next;
    const opponent =
        fight.fighter1Card.id === fighterId
            ? fight.fighter2Card
            : fight.fighter1Card;
    const eventLine = `${fight.eventName} · ${formatShortDate(start)}`;

    return (
        <Link href={routes.event(fight.eventSlug)} asChild>
            <Pressable
                role="link"
                aria-label={`Next fight against ${opponent.fullName}, ${eventLine}`}
                className="bg-primary-tint greyball-border mt-3.5 flex-row items-center gap-3.5 rounded-none p-3.5 active:opacity-90"
            >
                <View className="bg-primary rounded-pill h-8 justify-center px-2.5">
                    <Text className="text-micro text-on-dark font-bold">
                        NEXT
                    </Text>
                </View>
                <View className="min-w-0 flex-1 gap-0.5">
                    <View className="flex-row items-center gap-1.5">
                        <Text
                            numberOfLines={1}
                            className="text-body text-ink shrink font-semibold"
                        >
                            {`vs. ${opponent.fullName}`}
                        </Text>
                        {fight.isForTitle ? (
                            <Tag variant="gold" label="TITLE" />
                        ) : null}
                    </View>
                    <Text
                        numberOfLines={1}
                        className="text-caption text-text-muted"
                    >
                        {eventLine}
                    </Text>
                </View>
            </Pressable>
        </Link>
    );
}
