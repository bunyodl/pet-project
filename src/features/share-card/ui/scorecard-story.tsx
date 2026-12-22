import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Logo } from '@/shared/ui/logo';
import { Text } from '@/shared/ui/text';

import {
    CARD_SIZES,
    ROOMY_ROUND_COUNT,
    STORY_FOOTER,
} from '../config/share-card';
import type { ScorecardShareData } from '../types/share-card.type';
import { CardFighter } from './card-fighter';
import { CardScoreRows } from './card-score-rows';
import { CardTags } from './card-tags';

export function ScorecardStory({ data }: { data: ScorecardShareData }) {
    const [left, right] = data.fighters;
    const eventLines = [data.eventName, data.position].filter(Boolean);

    return (
        <View
            className="greyball-hero-border bg-background overflow-hidden"
            style={CARD_SIZES['scorecard-story']}
        >
            <View className="bg-navy gap-4 px-5.5 pt-7 pb-5.5">
                <View className="flex-row items-center justify-between">
                    <Logo variant="white-g" height={26} />
                    <Text className="text-tab-label text-on-dark/70 font-semibold tracking-[0.8px] uppercase">
                        My Scorecard
                    </Text>
                </View>
                <View className="flex-row items-center">
                    <CardFighter fighter={left} side="left" layout="stack" />
                    <Text className="text-micro text-on-dark/60 max-w-28 text-center leading-[1.4] font-semibold">
                        {eventLines.join('\n')}
                    </Text>
                    <CardFighter fighter={right} side="right" layout="stack" />
                </View>
            </View>
            <View
                className={cn(
                    'flex-1 px-5.5 pt-7.5 pb-5',
                    data.rounds.length > ROOMY_ROUND_COUNT
                        ? 'gap-3'
                        : 'gap-6.5',
                )}
            >
                <CardScoreRows
                    rounds={data.rounds}
                    total={data.total}
                    totalLabel="Total"
                />
                <CardTags
                    scoredLive={data.scoredLive}
                    fansAgree={data.fansAgree}
                />
                <View className="bg-ink greyball-border mt-auto h-11.5 items-center justify-center">
                    <Text className="text-body-sm text-on-dark font-bold">
                        {STORY_FOOTER}
                    </Text>
                </View>
            </View>
        </View>
    );
}
