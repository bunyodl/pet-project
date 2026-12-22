import { X } from 'lucide-react-native';
import { View } from 'react-native';

import type { RecapTotals } from '@/features/prediction-recap';

import type { PredictionProfile, UserPicksFight } from '@/entities/prediction';

import { IconButton } from '@/shared/ui/icon-button';
import { useSafeTopHeight } from '@/shared/ui/safe-top';
import { Text } from '@/shared/ui/text';

import { NUMBER_POP, XP_NUMBER_CLASS } from '../config/recap-header-config';
import { formatRankChange } from '../lib/format-rank-change';
import { useRankChange } from '../model/hooks/use-rank-change';
import { HeaderStat } from './header-stat';
import { ResultDots } from './result-dots';

type RecapHeaderProps = {
    eventName: string;
    totals: RecapTotals;
    fights: UserPicksFight[];
    profile: PredictionProfile | undefined;
    onClose: () => void;
};

export function RecapHeader({
    eventName,
    totals,
    fights,
    profile,
    onClose,
}: RecapHeaderProps) {
    const rankChange = useRankChange(profile, totals.xp);
    const [countDelay, xpDelay] = NUMBER_POP.delaysMs;

    return (
        <View
            className="bg-navy gap-4 rounded-br-[32px] px-5 pb-6"
            style={{ paddingTop: useSafeTopHeight() }}
        >
            <View className="flex-row items-center justify-between">
                <Text className="text-label-caps text-on-dark-muted font-semibold tracking-[1px] uppercase">
                    Fight-Night Recap
                </Text>
                <IconButton
                    icon={X}
                    label="Close"
                    variant="dark"
                    onPress={onClose}
                />
            </View>
            <Text
                role="heading"
                aria-level={1}
                className="text-on-dark text-[24px] leading-[1.2] font-bold"
            >
                {eventName}
            </Text>
            <View className="flex-row items-end justify-between gap-3">
                <HeaderStat
                    value={`${String(totals.right)}/${String(totals.total)}`}
                    caption={`picks right · ${String(totals.percent)}%`}
                    delayMs={countDelay}
                    valueClassName="text-on-dark text-[56px] leading-none"
                />
                <HeaderStat
                    end
                    value={`+${String(totals.xp)} XP`}
                    caption={formatRankChange(rankChange)}
                    delayMs={xpDelay}
                    valueClassName={XP_NUMBER_CLASS}
                />
            </View>
            <ResultDots
                dots={fights.map(fight => ({
                    id: fight.id,
                    hit: fight.prediction.isWinnerCorrect === true,
                }))}
            />
        </View>
    );
}
