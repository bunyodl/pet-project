import { Link } from 'expo-router';
import { Pressable, View } from 'react-native';

import type { RecentView } from '@/features/recently-viewed';

import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';
import { Avatar, AvatarFallback } from '@/shared/ui/avatar';
import { Text } from '@/shared/ui/text';

import { RECENT_KIND_LABELS } from '../config/explore-config';
import { getRecentViewHref } from '../lib/get-recent-view-href';

export function RecentViewChip({ view }: { view: RecentView }) {
    const kind = RECENT_KIND_LABELS[view.kind];

    return (
        <Link href={getRecentViewHref(view)} asChild>
            <Pressable
                role="link"
                aria-label={`${view.name}, ${kind}`}
                className="border-border rounded-pill flex-row items-center gap-2.5 border py-2 pr-3.5 pl-2 active:opacity-70"
            >
                <Avatar aria-hidden size="sm" className="size-9">
                    <AvatarFallback>
                        {initialsFormatter(view.name)}
                    </AvatarFallback>
                </Avatar>
                <View>
                    <Text className="text-body-sm font-semibold">
                        {view.name}
                    </Text>
                    <Text className="text-micro text-text-muted">{kind}</Text>
                </View>
            </Pressable>
        </Link>
    );
}
