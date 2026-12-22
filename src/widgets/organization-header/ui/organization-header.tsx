import { View } from 'react-native';

import { FollowAction, type FollowGuard } from '@/features/follow';

import type { OrganizationDetailsResponse } from '@/entities/organization';

import { Text } from '@/shared/ui/text';
import { Typography } from '@/shared/ui/typography-comp';

import { findWebsiteUrl } from '../lib/find-website-url';
import { OrganizationCover } from './organization-cover';
import { OrganizationLogoTile } from './organization-logo-tile';
import { WebsiteButton } from './website-button';

type OrganizationHeaderProps = {
    details: OrganizationDetailsResponse;
    guard: FollowGuard;
};

export function OrganizationHeader({
    details,
    guard,
}: OrganizationHeaderProps) {
    const websiteUrl = findWebsiteUrl(details.mediaLinks);

    return (
        <View>
            <OrganizationCover slug={details.slug} alias={details.alias} />
            <View className="items-center gap-2.5 px-4">
                <OrganizationLogoTile
                    name={details.fullName}
                    logoUri={details.logoURI}
                />
                <Typography
                    variant="page-title"
                    role="heading"
                    aria-level={1}
                    className="text-ink mt-1.5 text-center font-bold"
                >
                    {details.fullName}
                </Typography>
                {details.headquarters ? (
                    <Text className="text-body text-text-muted text-center">
                        {details.headquarters}
                    </Text>
                ) : null}
                <FollowAction
                    kind="organization"
                    slug={details.slug}
                    name={details.fullName}
                    meta={details.headquarters ?? ''}
                    avatarUri={details.logoURI}
                    size="profile"
                    guard={guard}
                    buttonVariant="ink"
                    promptVariant="plain"
                    beside={
                        websiteUrl ? <WebsiteButton url={websiteUrl} /> : null
                    }
                    className="mt-2 w-full"
                />
            </View>
        </View>
    );
}
