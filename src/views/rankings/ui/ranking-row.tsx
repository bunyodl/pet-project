import { View } from 'react-native';

import type { RankedFighter } from '@/shared/api/mock/rankings/rankings';
import { entityHref } from '@/shared/config/entity-href';
import { EntityLink } from '@/shared/config/entity-link';
import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';
import { Avatar, AvatarFallback } from '@/shared/ui/avatar';
import { Text } from '@/shared/ui/text';

import { MovementPill } from './movement-pill';

export function RankingRow({ fighter }: { fighter: RankedFighter }) {
    return (
        <View role="listitem" className="border-divider border-b">
            <EntityLink
                href={entityHref.fighter(fighter.slug)}
                className="flex-row items-center gap-3.5 py-3 active:opacity-70"
            >
                <Text className="font-display text-card-title w-7 text-center">{fighter.rank}</Text>
                <Avatar size="sm" className="size-11" aria-hidden>
                    <AvatarFallback>{initialsFormatter(fighter.name)}</AvatarFallback>
                </Avatar>
                <View className="min-w-0 flex-1 gap-0.5">
                    <Text numberOfLines={1} className="text-body font-semibold">
                        {fighter.name}
                    </Text>
                    <Text className="text-caption text-text-muted">{fighter.record}</Text>
                </View>
                <MovementPill movement={fighter.movement} />
            </EntityLink>
        </View>
    );
}
