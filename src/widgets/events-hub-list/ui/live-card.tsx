import { Link } from 'expo-router';
import { Pressable, View } from 'react-native';

import type { EventSummaryResponse } from '@/entities/event';

import type { LiveBout } from '@/shared/api/mock/live-event/live-bout';
import { routes } from '@/shared/config/routes';
import { Text } from '@/shared/ui/text';

import { BoutLine } from './bout-line';
import { LiveProgress } from './live-progress';
import { LiveTag } from './live-tag';

type LiveCardProps = { event: EventSummaryResponse; bout?: LiveBout };

export function LiveCard({ event, bout }: LiveCardProps) {
    const href = bout ? routes.fight(bout.fightId) : routes.event(event.slug);

    return (
        <Link href={href} asChild>
            <Pressable
                role="link"
                aria-label={`${event.fullName}, live`}
                className="bg-navy greyball-border gap-3.5 p-4.5 active:opacity-90"
            >
                <View className="flex-row items-center justify-between">
                    <LiveTag />
                    {event.location ? (
                        <Text className="text-micro text-on-dark-muted">
                            {event.location}
                        </Text>
                    ) : null}
                </View>
                <View className="gap-1">
                    <Text className="text-section text-on-dark font-bold">
                        {event.name}
                    </Text>
                    {bout ? (
                        <Text className="text-body-sm text-on-dark-muted">
                            {`${bout.cardLabel} · Bout ${bout.boutNumber} of ${bout.boutCount}`}
                        </Text>
                    ) : null}
                </View>
                {bout ? <BoutLine bout={bout} /> : null}
                {bout ? (
                    <LiveProgress
                        done={bout.boutNumber - 1}
                        total={bout.boutCount}
                    />
                ) : null}
                <View className="bg-on-dark greyball-border h-11 items-center justify-center">
                    <Text className="text-body text-navy font-semibold">
                        {bout ? 'Score This Fight' : 'Follow It Live'}
                    </Text>
                </View>
            </Pressable>
        </Link>
    );
}
