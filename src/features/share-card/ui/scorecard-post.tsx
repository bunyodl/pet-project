import { View } from 'react-native';

import { Logo } from '@/shared/ui/logo';
import { Text } from '@/shared/ui/text';

import { CARD_SIZES } from '../config/share-card';
import { scoredWhenLabel } from '../lib/scored-when-label';
import type { ScorecardShareData } from '../types/share-card.type';
import { CardFighter } from './card-fighter';
import { CardScoreRows } from './card-score-rows';

export function ScorecardPost({ data }: { data: ScorecardShareData }) {
    const [left, right] = data.fighters;

    return (
        <View
            className="greyball-hero-border bg-background border-border overflow-hidden border"
            style={CARD_SIZES['scorecard-post']}
        >
            <View className="bg-navy flex-row items-center gap-2 px-7 py-5">
                <CardFighter fighter={left} side="left" layout="row" />
                <Text className="text-tab-label text-on-dark/65 font-semibold tracking-[0.6px] uppercase">
                    My Card
                </Text>
                <CardFighter fighter={right} side="right" layout="row" />
            </View>
            <View className="flex-1 justify-between px-7 py-5">
                <CardScoreRows
                    rounds={data.rounds}
                    total={data.total}
                    totalLabel={`Total · ${scoredWhenLabel(data.scoredLive)}`}
                />
                <View className="flex-row items-center justify-between gap-3">
                    <Logo variant="wordmark" height={16} />
                    {data.fansAgree === null ? null : (
                        <Text className="text-micro text-primary-text font-semibold">
                            {`Fans agree ${String(data.fansAgree)}%`}
                        </Text>
                    )}
                    <Text
                        numberOfLines={1}
                        className="text-micro text-text-muted shrink"
                    >
                        {data.eventName ?? ''}
                    </Text>
                </View>
            </View>
        </View>
    );
}
