import { Link } from 'expo-router';
import { ChevronRight } from 'lucide-react-native';
import { Pressable, View } from 'react-native';

import { routes } from '@/shared/config/routes';
import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';
import type { FightingRecordDetailsResponse } from '@/shared/types/fight/fighting-record-details-response.type';
import { Icon } from '@/shared/ui/icon';
import { OrgMark } from '@/shared/ui/org-mark';
import { Text } from '@/shared/ui/text';

export function FightsForRow({
    record,
}: {
    record: FightingRecordDetailsResponse;
}) {
    const { organizationName, organizationSlug, affiliation } = record;

    if (!organizationName || !organizationSlug) return null;

    const meta = [organizationName, affiliation].filter(Boolean).join(' · ');

    return (
        <Link href={routes.organization(organizationSlug)} asChild>
            <Pressable
                role="link"
                aria-label={`Fights for ${organizationName}`}
                className="border-divider min-h-11 flex-row items-center gap-3 border-t py-3.5 active:opacity-70"
            >
                <OrgMark
                    initials={initialsFormatter(organizationName)}
                    className="size-10"
                />
                <View className="min-w-0 flex-1">
                    <Text className="text-micro text-text-muted">
                        Fights for
                    </Text>
                    <Text
                        numberOfLines={1}
                        className="text-body text-ink font-semibold"
                    >
                        {meta}
                    </Text>
                </View>
                <Icon as={ChevronRight} className="text-text-disabled" />
            </Pressable>
        </Link>
    );
}
