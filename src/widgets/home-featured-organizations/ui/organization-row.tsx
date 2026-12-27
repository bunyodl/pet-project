import ChevronRight from 'lucide-react-native/icons/chevron-right';
import { View } from 'react-native';

import { entityHref } from '@/shared/config/entity-href';
import { EntityLink } from '@/shared/config/entity-link';
import { Icon } from '@/shared/ui/icon';
import { OrgMark } from '@/shared/ui/org-mark';
import { Text } from '@/shared/ui/text';

import { formatOrganizationMeta } from '../lib/format-organization-meta';
import { useOrganizationEventsCount } from '../model/hooks/use-organization-events-count';
import type { FeaturedOrganization } from '../types/featured-organization.type';

interface OrganizationRowProps {
    organization: FeaturedOrganization;
}

export function OrganizationRow({ organization }: OrganizationRowProps) {
    const { slug, name, initials, headquarters } = organization;
    const meta = formatOrganizationMeta(useOrganizationEventsCount(slug), headquarters);

    const href = entityHref.organization(slug);

    return (
        <EntityLink href={href} className="flex-row items-center gap-3.5 py-3 active:opacity-70">
            <OrgMark initials={initials} />
            <View className="flex-1 gap-0.75">
                <Text numberOfLines={1} className="text-body-lg text-ink font-semibold">
                    {name}
                </Text>
                {meta ? (
                    <Text numberOfLines={1} className="text-caption text-text-muted">
                        {meta}
                    </Text>
                ) : null}
            </View>
            {href ? <Icon as={ChevronRight} className="text-icon-muted size-5" /> : null}
        </EntityLink>
    );
}
