import { Link } from 'expo-router';
import { Pressable, View } from 'react-native';

import type { RankingChampion } from '@/shared/api/mock/rankings/rankings';
import { routes } from '@/shared/config/routes';
import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';
import { Avatar, AvatarFallback } from '@/shared/ui/avatar';
import { Card } from '@/shared/ui/card';
import { Tag } from '@/shared/ui/tag';
import { Text } from '@/shared/ui/text';

import { formatChampionMeta } from '../lib/format-champion-meta';

type ChampionCardProps = {
    champion: RankingChampion;
    weightClass: string;
};

export function ChampionCard({ champion, weightClass }: ChampionCardProps) {
    return (
        <Card variant="dark" className="mx-4 mt-6 p-0">
            <Link href={routes.fighter(champion.slug)} asChild>
                <Pressable
                    role="link"
                    className="flex-row items-center gap-4 p-5 active:opacity-90"
                >
                    <Avatar size="lg" className="size-18" aria-hidden>
                        <AvatarFallback
                            className="bg-on-dark/14"
                            textClassName="text-on-dark text-[22px]"
                        >
                            {initialsFormatter(champion.name)}
                        </AvatarFallback>
                    </Avatar>
                    <View className="min-w-0 flex-1 gap-1">
                        <Tag variant="gold" label="Champion" />
                        <Text
                            numberOfLines={1}
                            className="text-section font-semibold"
                        >
                            {champion.name}
                        </Text>
                        <Text className="text-caption text-on-dark-muted">
                            {formatChampionMeta(
                                weightClass,
                                champion.record,
                                champion.titleDefenses,
                            )}
                        </Text>
                    </View>
                </Pressable>
            </Link>
        </Card>
    );
}
