import { FollowAction, type FollowGuard } from '@/features/follow';

import { routes } from '@/shared/config/routes';
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar';
import { ListRow } from '@/shared/ui/list-row';

import type { ExploreFighterItem } from '../types/explore-fighters.type';

type ExploreFighterRowProps = {
    fighter: ExploreFighterItem;
    guard: FollowGuard;
};

export function ExploreFighterRow({ fighter, guard }: ExploreFighterRowProps) {
    return (
        <ListRow
            href={routes.fighter(fighter.slug)}
            leading={
                <Avatar key={fighter.slug}>
                    {fighter.avatarUri ? (
                        <AvatarImage
                            src={fighter.avatarUri}
                            alt={fighter.name}
                        />
                    ) : null}
                    <AvatarFallback>{fighter.initials}</AvatarFallback>
                </Avatar>
            }
            title={fighter.name}
            meta={fighter.meta}
            trailing={
                <FollowAction
                    key={fighter.slug}
                    kind="fighter"
                    slug={fighter.slug}
                    name={fighter.name}
                    meta={fighter.meta}
                    avatarUri={fighter.avatarUri}
                    size="list"
                    guard={guard}
                />
            }
        />
    );
}
