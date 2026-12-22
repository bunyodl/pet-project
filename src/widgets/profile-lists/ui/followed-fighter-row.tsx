import type { FollowedItem } from '@/shared/api/mock/follow/follow';
import { routes } from '@/shared/config/routes';
import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar';
import { ListRow } from '@/shared/ui/list-row';

import { KIND_TAG } from '../config/profile-lists-config';
import { useFighterMeta } from '../model/hooks/use-fighter-meta';
import { KindTag } from './kind-tag';

export function FollowedFighterRow({ item }: { item: FollowedItem }) {
    const meta = useFighterMeta(item.slug, item.meta);

    return (
        <ListRow
            href={routes.fighter(item.slug)}
            leading={
                <Avatar className="size-12">
                    {item.avatarUri ? (
                        <AvatarImage src={item.avatarUri} alt={item.name} />
                    ) : null}
                    <AvatarFallback textClassName="text-body">
                        {initialsFormatter(item.name)}
                    </AvatarFallback>
                </Avatar>
            }
            title={item.name}
            meta={meta}
            trailing={<KindTag label={KIND_TAG.fighter} />}
        />
    );
}
