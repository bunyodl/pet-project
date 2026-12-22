import { FollowAction, type FollowGuard } from '@/features/follow';

import type { FollowedItem, FollowKind } from '@/shared/api/mock/follow/follow';
import { routes } from '@/shared/config/routes';
import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar';
import { ListRow } from '@/shared/ui/list-row';
import { OrgMark } from '@/shared/ui/org-mark';

type FollowedRowProps = {
    kind: FollowKind;
    item: FollowedItem;
    guard: FollowGuard;
};

export function FollowedRow({ kind, item, guard }: FollowedRowProps) {
    const initials = initialsFormatter(item.name);

    return (
        <ListRow
            href={
                kind === 'fighter'
                    ? routes.fighter(item.slug)
                    : routes.organization(item.slug)
            }
            leading={
                kind === 'fighter' ? (
                    <Avatar key={item.slug}>
                        {item.avatarUri ? (
                            <AvatarImage src={item.avatarUri} alt={item.name} />
                        ) : null}
                        <AvatarFallback>{initials}</AvatarFallback>
                    </Avatar>
                ) : (
                    <OrgMark initials={initials} aria-hidden />
                )
            }
            title={item.name}
            meta={item.meta}
            trailing={
                <FollowAction
                    key={item.slug}
                    kind={kind}
                    slug={item.slug}
                    name={item.name}
                    meta={item.meta}
                    avatarUri={item.avatarUri}
                    size="list"
                    guard={guard}
                />
            }
        />
    );
}
