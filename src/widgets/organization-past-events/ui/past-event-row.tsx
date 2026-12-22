import { Link } from 'expo-router';
import { Pressable, View } from 'react-native';

import type { OrganizationEventResponse } from '@/entities/organization';

import { routes } from '@/shared/config/routes';
import { Text } from '@/shared/ui/text';

import { formatPastEventMeta } from '../lib/format-past-event-meta';

export function PastEventRow({ event }: { event: OrganizationEventResponse }) {
    const meta = formatPastEventMeta(event);

    return (
        <Link
            href={routes.fromPath(`/events/${event.slug}?tab=results`)}
            asChild
        >
            <Pressable
                role="link"
                aria-label={`${event.name} results`}
                className="border-divider min-h-11 flex-row items-center gap-3.5 border-b py-3.5 active:opacity-70"
            >
                <View className="min-w-0 flex-1 gap-0.75">
                    <Text
                        numberOfLines={1}
                        className="text-body text-ink font-semibold"
                    >
                        {event.name}
                    </Text>
                    {meta ? (
                        <Text
                            numberOfLines={1}
                            className="text-caption text-text-muted"
                        >
                            {meta}
                        </Text>
                    ) : null}
                </View>
                <Text className="text-body-sm text-primary font-medium">
                    Results
                </Text>
            </Pressable>
        </Link>
    );
}
