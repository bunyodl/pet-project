import { Pressable, View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

import { type BoutFighter, BoutFighterColumn } from './bout-fighter';
import { BoutPredictButton } from './bout-predict-button';

type BoutBigBodyProps = {
    label: string;
    fighterA: BoutFighter;
    fighterB: BoutFighter;
    predictLabel?: string;
    onPredict?: () => void;
    onOpenFight?: () => void;
    dark?: boolean;
    main?: boolean;
};

function BoutBigBody({
    label,
    fighterA,
    fighterB,
    predictLabel,
    onPredict,
    onOpenFight,
    dark,
    main,
}: BoutBigBodyProps) {
    return (
        <>
            <Pressable
                role="link"
                disabled={!onOpenFight}
                onPress={onOpenFight}
                className="min-h-11 justify-center"
            >
                <Text
                    className={cn(
                        'text-micro text-center font-semibold',
                        dark ? 'text-primary-on-dark' : 'text-primary-text',
                    )}
                >
                    {onOpenFight ? `${label} · Fight Details` : label}
                </Text>
            </Pressable>
            <View className="flex-row items-center gap-2">
                <BoutFighterColumn fighter={fighterA} dark={dark} main={main} />
                <Text
                    className={cn(
                        'text-caption w-8 text-center font-semibold',
                        dark ? 'text-on-dark-muted' : 'text-text-muted',
                    )}
                >
                    VS
                </Text>
                <BoutFighterColumn fighter={fighterB} dark={dark} main={main} />
            </View>
            {predictLabel ? (
                <BoutPredictButton label={predictLabel} onPress={onPredict} />
            ) : null}
        </>
    );
}

export { BoutBigBody };
