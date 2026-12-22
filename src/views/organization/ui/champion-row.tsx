import { Link } from 'expo-router';
import { Trophy } from 'lucide-react-native';
import { Pressable, View } from 'react-native';

import type { OrganizationChampion } from '@/shared/api/mock/organization-roster/organization-roster';
import { routes } from '@/shared/config/routes';
import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';
import { Avatar, AvatarFallback } from '@/shared/ui/avatar';
import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

export function ChampionRow({ champion }: { champion: OrganizationChampion }) {
    return (
        <Link href={routes.fighter(champion.slug)} asChild>
            <Pressable
                role="link"
                aria-label={`${champion.name}, champion, ${champion.division}`}
                className="border-divider min-h-11 flex-row items-center gap-3.5 border-b py-3 active:opacity-70"
            >
                <Avatar className="size-12">
                    <AvatarFallback textClassName="text-body-lg">
                        {initialsFormatter(champion.name)}
                    </AvatarFallback>
                </Avatar>
                <View className="min-w-0 flex-1 gap-0.5">
                    <Text
                        numberOfLines={1}
                        className="text-body text-ink font-semibold"
                    >
                        {champion.name}
                    </Text>
                    <Text
                        numberOfLines={1}
                        className="text-caption text-text-muted"
                    >
                        {champion.division}
                    </Text>
                </View>
                <View className="bg-gold-bg rounded-pill h-6.5 flex-row items-center gap-1 px-2.5">
                    <Icon
                        as={Trophy}
                        strokeWidth={2.2}
                        className="text-gold-text size-[13px]"
                    />
                    <Text className="text-micro text-gold-text font-semibold">
                        Champion
                    </Text>
                </View>
            </Pressable>
        </Link>
    );
}
