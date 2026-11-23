import { View } from 'react-native';

import { formatFightTime } from '@/shared/lib/strings/format-fight-time';
import { formatResultLead } from '@/shared/lib/strings/format-result-lead';
import { Text } from '@/shared/ui/text';

import { buildPickSummary } from '../../lib/build-pick-summary';
import type { FightScreenData } from '../../types/fight-screen-data.type';
import { YourPickRow } from './your-pick-row';

export function ResultSection({ data }: { data: FightScreenData }) {
    const { fight, userPick } = data;
    const method = formatResultLead(fight.result, fight.lead);
    const time = formatFightTime(fight.finishedAtRound, fight.finishedAtTime);
    const pick = userPick ? buildPickSummary({ pick: userPick, fight }) : null;

    if (!method && !pick) return null;

    return (
        <View className="mx-4 mt-5 gap-2.5">
            {method ? (
                <View className="bg-surface min-h-12 flex-row items-center justify-between gap-3 rounded-lg px-4 py-3">
                    <Text className="text-body-lg shrink font-semibold">
                        {method}
                    </Text>
                    {time ? (
                        <Text className="text-caption text-text-muted">
                            {time}
                        </Text>
                    ) : null}
                </View>
            ) : null}
            {pick ? (
                <YourPickRow label={pick.label} isRight={pick.isRight} />
            ) : null}
        </View>
    );
}
