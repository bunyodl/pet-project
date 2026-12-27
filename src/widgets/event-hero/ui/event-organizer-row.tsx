import ChevronRight from 'lucide-react-native/icons/chevron-right';
import { View } from 'react-native';

import type { EventDetailsResponse } from '@/entities/event';

import { entityHref } from '@/shared/config/entity-href';
import { EntityLink } from '@/shared/config/entity-link';
import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';
import { Icon } from '@/shared/ui/icon';
import { OrgMark } from '@/shared/ui/org-mark';
import { Text } from '@/shared/ui/text';

export function EventOrganizerRow({ organization }: Pick<EventDetailsResponse, 'organization'>) {
    const href = entityHref.organization(organization.slug);

    return (
        <EntityLink
            href={href}
            aria-label={`Organized by ${organization.name}`}
            className="border-divider min-h-11 flex-row items-center gap-3 border-y py-3 active:opacity-70"
        >
            <OrgMark initials={initialsFormatter(organization.name)} className="size-10" />
            <View className="flex-1">
                <Text className="text-micro text-text-muted">Organized by</Text>
                <Text className="text-body text-ink font-semibold">{organization.name}</Text>
            </View>
            {href ? <Icon as={ChevronRight} className="text-text-disabled" /> : null}
        </EntityLink>
    );
}
