import type { OrganizationRosterFighter } from '@/shared/api/mock/organization-roster/organization-roster';
import { entityHref } from '@/shared/config/entity-href';
import { EntityLink } from '@/shared/config/entity-link';
import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';
import { Avatar, AvatarFallback } from '@/shared/ui/avatar';
import { Text } from '@/shared/ui/text';

export function RosterItem({ fighter }: { fighter: OrganizationRosterFighter }) {
    return (
        <EntityLink
            href={entityHref.fighter(fighter.slug)}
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
        </EntityLink>
    );
}
