import { View } from 'react-native';

import { Tag } from '@/shared/ui/tag';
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
                <Tag variant="loss" label="CANCELLED" />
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
