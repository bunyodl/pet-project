import { Link } from 'expo-router';
import { ChevronRight } from 'lucide-react-native';
import { Pressable, View } from 'react-native';

import { FollowAction, type FollowGuard } from '@/features/follow';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { routes } from '@/shared/config/routes';
import { Icon } from '@/shared/ui/icon';
import { OrgMark } from '@/shared/ui/org-mark';
import { Text } from '@/shared/ui/text';

import type { FeaturedOrganization } from '../types/featured-organization.type';

type OrganizationRowProps = {
    organization: FeaturedOrganization;
    guard: FollowGuard;
};

export function OrganizationRow({ organization, guard }: OrganizationRowProps) {
    const { slug, name, initials, headquarters, logoUri } = organization;
    const canFollow = isFeatureEnabled('follow');

    return (
        <View className="flex-row flex-wrap items-center gap-x-3.5 py-3">
            <Link href={routes.organization(slug)} asChild>
                <Pressable
                    role="link"
                    className="min-w-40 flex-1 flex-row items-center gap-3.5 active:opacity-70"
                >
                    <OrgMark initials={initials} />
                    <View className="flex-1 gap-0.75">
                        <Text
                            numberOfLines={1}
                            className="text-body-lg text-ink font-semibold"
                        >
                            {name}
                        </Text>
                        {headquarters ? (
                            <Text
                                numberOfLines={1}
                                className="text-caption text-text-muted"
                            >
                                {headquarters}
                            </Text>
                        ) : null}
                    </View>
                    {canFollow ? null : (
                        <Icon
                            as={ChevronRight}
                            className="text-icon-muted size-5"
                        />
                    )}
                </Pressable>
            </Link>
            <FollowAction
                kind="organization"
                slug={slug}
                name={name}
                meta={headquarters ?? ''}
                avatarUri={logoUri}
                size="list"
                guard={guard}
            />
        </View>
    );
}
