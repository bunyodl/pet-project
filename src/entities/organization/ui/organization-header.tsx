import { Image } from 'expo-image';
import { Pressable, View } from 'react-native';
import { withUniwind } from 'uniwind';

import { getOpenableUrl, openLink } from '@/shared/lib/open-link';
import { Card } from '@/shared/ui/card';
import { SocialIcon } from '@/shared/ui/social-icon';
import { SuggestEditDialog } from '@/shared/ui/suggest-edit-dialog';
import { Text } from '@/shared/ui/text';
import { TypographyH2, TypographyP } from '@/shared/ui/typography';
import { cn } from '@/shared/utils/cn';
import { getDateOnlyParts } from '@/shared/utils/date-only';
import { getSocialIcon } from '@/shared/utils/get-social-icon';
import { getValidImageSrc } from '@/shared/utils/get-valid-image-src';

import { isAllowedSocialPlatform } from '../lib/is-allowed-social-platform';
import type { OrganizationDetailsResponse } from '../types/organization-details-response.type';

const StyledImage = withUniwind(Image);

interface OrganizationHeaderProps {
    organizationDetails: OrganizationDetailsResponse;
    /** Visible about copy for SEO / page body */
    aboutText?: string;
}

interface OrganizationHeaderRowProps {
    label: string;
    value: string;
    isLast?: boolean;
}

function OrganizationHeaderRow({
    label,
    value,
    isLast = false,
}: OrganizationHeaderRowProps) {
    return (
        <View
            className={cn(
                'min-h-[34px] w-full flex-row items-center justify-between gap-1 py-2',
                !isLast && 'border-line-2 border-b',
            )}
        >
            <Text className="text-foreground shrink-0 text-sm font-medium">
                {label}
            </Text>
            <Text className="text-foreground min-w-0 shrink text-right text-sm font-semibold">
                {value}
            </Text>
        </View>
    );
}

function OrganizationHeaderTitle({
    logoURI,
    fullName,
}: Pick<OrganizationDetailsResponse, 'logoURI' | 'fullName'>) {
    const validLogoSrc = getValidImageSrc(logoURI);

    return (
        <View className="flex-row items-center gap-4">
            {validLogoSrc && (
                <View className="relative size-20 shrink-0 rounded-full">
                    <StyledImage
                        source={{ uri: validLogoSrc }}
                        alt={`${fullName} logo`}
                        contentFit="contain"
                        className="size-full"
                    />
                </View>
            )}
            <Text
                role="heading"
                aria-level={1}
                className="text-foreground shrink text-2xl leading-none font-semibold"
            >
                {fullName}
            </Text>
        </View>
    );
}

function OrganizationSocialLinks({
    links,
}: {
    links: OrganizationDetailsResponse['mediaLinks'];
}) {
    return (
        <View className="min-h-[34px] w-full flex-row items-center justify-between gap-1 py-2">
            <Text className="text-foreground shrink-0 text-sm font-medium">
                Links
            </Text>
            <View aria-label="Social media links" className="flex-row gap-4">
                {links.map(social => (
                    <Pressable
                        key={social.platform}
                        role="link"
                        aria-label={`Link to ${social.platform}`}
                        hitSlop={13}
                        className="active:opacity-70"
                        onPress={() => openLink(social.linkURI)}
                    >
                        <SocialIcon
                            name={getSocialIcon(social.platform)}
                            size={18}
                        />
                    </Pressable>
                ))}
            </View>
        </View>
    );
}

function OrganizationHeaderCard({
    organizationDetails,
}: Pick<OrganizationHeaderProps, 'organizationDetails'>) {
    const {
        id,
        fullName,
        alias,
        headquarters,
        ownedBy,
        foundedOn,
        mediaLinks,
    } = organizationDetails;

    const rows = [
        { label: 'Known as', value: alias },
        { label: 'Headquarters', value: headquarters },
        { label: 'Owned by', value: ownedBy },
        {
            label: 'Founded',
            value: getDateOnlyParts(foundedOn)?.year.toString(),
        },
    ].filter(
        (row): row is { label: string; value: string } =>
            row.value != null && row.value !== '',
    );

    // Only Facebook, Instagram, X, YouTube; a link must also be openable.
    const socialLinks = mediaLinks.filter(
        link =>
            isAllowedSocialPlatform(link.platform) &&
            getOpenableUrl(link.linkURI),
    );
    const hasSocialLinks = socialLinks.length > 0;

    return (
        <Card className="bg-surface-2 relative w-full gap-0 rounded-xl border-0 p-4 shadow-none">
            <View className="absolute -top-3 right-4">
                <SuggestEditDialog
                    entityType="organizations"
                    entityId={id}
                    entityName={fullName}
                    triggerAriaLabel="Suggest an edit for this organization"
                />
            </View>

            {rows.map((row, index) => (
                <OrganizationHeaderRow
                    key={row.label}
                    label={row.label}
                    value={row.value}
                    isLast={!hasSocialLinks && index === rows.length - 1}
                />
            ))}

            {hasSocialLinks && <OrganizationSocialLinks links={socialLinks} />}
        </Card>
    );
}

/**
 * Logo, name, about text and details card of the organization page.
 */
export function OrganizationHeader({
    organizationDetails,
    aboutText,
}: OrganizationHeaderProps) {
    return (
        <View className="flex-col gap-6">
            <OrganizationHeaderTitle
                logoURI={organizationDetails.logoURI}
                fullName={organizationDetails.fullName}
            />

            {aboutText ? (
                <View className="flex-col gap-2">
                    <TypographyH2 className="text-foreground pb-0">
                        About
                    </TypographyH2>
                    <TypographyP className="text-foreground/90">
                        {aboutText}
                    </TypographyP>
                </View>
            ) : null}

            <OrganizationHeaderCard organizationDetails={organizationDetails} />
        </View>
    );
}
