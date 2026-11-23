import { Link } from 'expo-router';
import { ChevronRight } from 'lucide-react-native';
import { Pressable, View } from 'react-native';

import type { EventDetailsResponse } from '@/entities/event';

import { routes } from '@/shared/config/routes';
import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';
import { Icon } from '@/shared/ui/icon';
import { OrgMark } from '@/shared/ui/org-mark';
import { Text } from '@/shared/ui/text';

export function EventOrganizerRow({
    organization,
}: Pick<EventDetailsResponse, 'organization'>) {
    return (
        <Link href={routes.organization(organization.slug)} asChild>
            <Pressable
                role="link"
                aria-label={`Organized by ${organization.name}`}
                className="border-divider min-h-11 flex-row items-center gap-3 border-y py-3 active:opacity-70"
            >
                <OrgMark
                    initials={initialsFormatter(organization.name)}
                    className="size-10"
                />
                <View className="flex-1">
                    <Text className="text-micro text-text-muted">
                        Organized by
                    </Text>
                    <Text className="text-body text-ink font-semibold">
                        {organization.name}
                    </Text>
                </View>
                <Icon as={ChevronRight} className="text-text-disabled" />
            </Pressable>
        </Link>
    );
}
