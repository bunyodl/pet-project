import { View } from 'react-native';

import { Text } from '@/shared/ui/text';

import { BoutCompactBody } from './bout-compact-body';
import type { BoutFighter } from './bout-fighter';

type BoutCancelledBodyProps = {
    label: string;
    fighterA: BoutFighter;
    fighterB: BoutFighter;
    reason?: string;
};

function BoutCancelledBody({
    label,
    fighterA,
    fighterB,
    reason,
}: BoutCancelledBodyProps) {
    return (
        <>
            <BoutCompactBody
                cancelled
                label={label}
                fighterA={fighterA}
                fighterB={fighterB}
            />
            <View className="flex-row items-center gap-2">
                <View className="bg-loss-bg h-5.5 justify-center rounded-sm px-2">
                    <Text className="text-tab-label text-loss font-bold tracking-[0.3px]">
                        CANCELLED
                    </Text>
                </View>
                {reason ? (
                    <Text className="text-caption text-text-muted flex-1">
                        {reason}
                    </Text>
                ) : null}
            </View>
        </>
    );
}

export { BoutCancelledBody };
