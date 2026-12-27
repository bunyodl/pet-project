import { View } from 'react-native';

import type { EventSummaryResponse } from '@/entities/event';

import { entityHref } from '@/shared/config/entity-href';
import { EntityLink } from '@/shared/config/entity-link';
import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';
import { OrgMark } from '@/shared/ui/org-mark';
import { PulseDot } from '@/shared/ui/pulse-dot';
import { Text } from '@/shared/ui/text';

export function LiveCompactRow({ event }: { event: EventSummaryResponse }) {
    return (
        <EntityLink
            href={entityHref.event(event.slug)}
            aria-label={`${event.fullName}, live`}
            className="border-border flex-row items-center gap-3.5 rounded-lg border p-3.5 active:opacity-70"
        >
            <OrgMark initials={initialsFormatter(event.name)} />
            <View className="min-w-0 flex-1 gap-0.5">
                <View className="flex-row items-center gap-1.5">
                    <PulseDot />
                    <Text className="text-micro text-live font-bold">LIVE</Text>
                </View>
                <Text numberOfLines={1} className="text-body-lg font-semibold">
                    {event.name}
                </Text>
                {event.location ? (
                    <Text numberOfLines={1} className="text-caption text-text-muted">
                        {event.location}
                    </Text>
                ) : null}
            </View>
        </EntityLink>
    );
}
