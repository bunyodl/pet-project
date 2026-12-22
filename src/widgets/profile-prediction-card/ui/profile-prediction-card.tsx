import { Link } from 'expo-router';
import { ChevronRight } from 'lucide-react-native';
import { Pressable, View } from 'react-native';

import {
    PREDICTION_TIER_CONFIG,
    useGetUserPredictionProfile,
} from '@/entities/prediction';

import { routes } from '@/shared/config/routes';
import { Icon } from '@/shared/ui/icon';
import { Skeleton } from '@/shared/ui/skeleton';
import { Text } from '@/shared/ui/text';

import { CARD_MEDAL } from '../config/prediction-card-config';
import { buildPredictionLine } from '../lib/build-prediction-line';
import { useSeasonRank } from '../model/hooks/use-season-rank';

export function ProfilePredictionCard() {
    const { data, isPending } = useGetUserPredictionProfile();
    const profile = data?.profile;
    const seasonRank = useSeasonRank(profile);
    const Medal = PREDICTION_TIER_CONFIG[profile?.tier ?? 'Beginner'].Icon;

    return (
        <Link href={routes.predictions} asChild>
            <Pressable
                role="link"
                className="bg-navy greyball-border mx-4 mt-3.5 flex-row items-center gap-3.5 rounded-none px-4 py-3.5 active:opacity-90"
            >
                <View aria-hidden style={CARD_MEDAL}>
                    {profile ? <Medal {...CARD_MEDAL} /> : null}
                </View>
                <View className="min-w-0 flex-1 gap-0.5">
                    <Text className="text-body-lg text-on-dark font-semibold">
                        My Predictions
                    </Text>
                    {profile ? (
                        <Text
                            numberOfLines={1}
                            className="text-caption text-on-dark-muted"
                        >
                            {buildPredictionLine(profile, seasonRank)}
                        </Text>
                    ) : isPending ? (
                        <Skeleton className="bg-on-dark-fill h-3.5 w-40" />
                    ) : null}
                </View>
                <Icon as={ChevronRight} className="text-on-dark size-5" />
            </Pressable>
        </Link>
    );
}
