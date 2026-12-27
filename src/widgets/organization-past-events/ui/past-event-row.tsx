import { View } from 'react-native';

import type { OrganizationEventResponse } from '@/entities/organization';

import { entityHref } from '@/shared/config/entity-href';
import { EntityLink } from '@/shared/config/entity-link';
import { Text } from '@/shared/ui/text';

import { formatPastEventMeta } from '../lib/format-past-event-meta';

export function PastEventRow({ event }: { event: OrganizationEventResponse }) {
    const meta = formatPastEventMeta(event);

    return (
        <EntityLink
            href={entityHref.event(event.slug, 'results')}
            aria-label={`${event.name} results`}
            className="border-divider min-h-11 flex-row items-center gap-3.5 border-b py-3.5 active:opacity-70"
        >
            <View className="min-w-0 flex-1 gap-0.75">
                <Text numberOfLines={1} className="text-body text-ink font-semibold">
                    {event.name}
                </Text>
                {meta ? (
                    <Text numberOfLines={1} className="text-caption text-text-muted">
                        {meta}
                    </Text>
                ) : null}
            </View>
            <Text className="text-body-sm text-primary font-medium">Results</Text>
        </EntityLink>
    );
}
