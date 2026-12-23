import { Link } from 'expo-router';
import ChevronRight from 'lucide-react-native/icons/chevron-right';
import { Pressable, View } from 'react-native';

import { routes } from '@/shared/config/routes';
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

    return (
        <Link href={routes.organization(slug)} asChild>
            <Pressable role="link" className="flex-row items-center gap-3.5 py-3 active:opacity-70">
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
                <Icon as={ChevronRight} className="text-icon-muted size-5" />
            </Pressable>
        </Link>
    );
}
