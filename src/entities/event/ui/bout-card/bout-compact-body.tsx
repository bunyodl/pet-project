import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

import type { BoutFighter } from './bout-fighter';
import { BoutPredictButton } from './bout-predict-button';

type BoutCompactBodyProps = {
    label: string;
    fighterA: BoutFighter;
    fighterB: BoutFighter;
    predictLabel?: string;
    onPredict?: () => void;
    cancelled?: boolean;
};

function BoutCompactBody({
    label,
    fighterA,
    fighterB,
    predictLabel,
    onPredict,
    cancelled,
}: BoutCompactBodyProps) {
    const nameClass = cn(
        'text-body text-ink font-semibold',
        cancelled && 'text-text-muted line-through',
    );

    return (
        <>
            <Text className="text-micro text-text-muted text-center font-semibold">
                {label}
            </Text>
            <View className="flex-row items-center justify-between gap-2">
                <View className="min-w-0 flex-1">
                    <Text className={nameClass}>{fighterA.name}</Text>
                    <Text className="text-micro text-text-muted">
                        {fighterA.record}
                    </Text>
                </View>
                <Text className="text-caption text-text-muted font-semibold">
                    VS
                </Text>
                <View className="min-w-0 flex-1 items-end">
                    <Text className={cn(nameClass, 'text-right')}>
                        {fighterB.name}
                    </Text>
                    <Text className="text-micro text-text-muted">
                        {fighterB.record}
                    </Text>
                </View>
            </View>
            {predictLabel ? (
                <BoutPredictButton
                    outline
                    label={predictLabel}
                    onPress={onPredict}
                />
            ) : null}
        </>
    );
}

export { BoutCompactBody };
