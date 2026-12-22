import { Link } from 'expo-router';
import { Pressable } from 'react-native';

import type { OrganizationRosterFighter } from '@/shared/api/mock/organization-roster/organization-roster';
import { routes } from '@/shared/config/routes';
import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';
import { Avatar, AvatarFallback } from '@/shared/ui/avatar';
import { Text } from '@/shared/ui/text';

export function RosterItem({
    fighter,
}: {
    fighter: OrganizationRosterFighter;
}) {
    return (
        <Link href={routes.fighter(fighter.slug)} asChild>
            <Pressable
                role="link"
                aria-label={fighter.name}
                className="w-21 items-center gap-1.5 active:opacity-70"
            >
                <Avatar className="size-18">
                    <AvatarFallback textClassName="text-[20px]">
                        {initialsFormatter(fighter.name)}
                    </AvatarFallback>
                </Avatar>
                <Text
                    numberOfLines={2}
                    className="text-caption text-ink text-center leading-[1.3] font-semibold"
                >
                    {fighter.name}
                </Text>
            </Pressable>
        </Link>
    );
}
