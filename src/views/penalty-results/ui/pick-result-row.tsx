import { View } from 'react-native';

import type { SettledPick } from '@/features/xp-penalties';

import type { PenaltyNightPick } from '@/shared/api/mock/penalties/penalties';
import { Avatar, AvatarFallback } from '@/shared/ui/avatar';
import { Text } from '@/shared/ui/text';

import { pickResultBanner } from '../lib/pick-result-banner';
import { ResultBanner } from './result-banner';

type PickResultRowProps = { pick: PenaltyNightPick & SettledPick };

export function PickResultRow({ pick }: PickResultRowProps) {
    const banner = pickResultBanner(pick);

    return (
        <View
            accessible
            aria-label={`${pick.bout}, your pick ${pick.pick}, ${banner.message}, ${banner.badge}`}
            className="border-divider gap-2.5 border-b py-3.5"
        >
            <View className="flex-row items-center gap-3">
                <Avatar size="sm" className="size-10">
                    <AvatarFallback>{pick.initials}</AvatarFallback>
                </Avatar>
                <View className="flex-1 gap-0.5">
                    <Text className="text-body text-ink font-semibold">
                        {pick.bout}
                    </Text>
                    <Text className="text-caption text-text-muted">
                        {`Your pick: ${pick.pick}`}
                    </Text>
                </View>
            </View>
            <ResultBanner banner={banner} />
        </View>
    );
}
