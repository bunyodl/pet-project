import { Pressable } from 'react-native';

import { Card } from '@/shared/ui/card';
import type { FocusTarget } from '@/shared/ui/overlay-layer';

import { BoutBigBody } from './bout-big-body';
import { BoutCancelledBody } from './bout-cancelled-body';
import { BoutCompactBody } from './bout-compact-body';
import type { BoutFighter } from './bout-fighter';

interface BoutCardProps {
    variant: 'main' | 'co-main' | 'compact' | 'cancelled' | 'dark';
    label: string;
    fighterA: BoutFighter;
    fighterB: BoutFighter;
    predictLabel?: string;
    reason?: string;
    onPredict?: () => void;
    predictRef?: FocusTarget;
    onOpenFight?: () => void;
    className?: string;
}

const BIG_CARD_VARIANT = {
    main: 'main',
    dark: 'dark',
    'co-main': 'default',
} as const;

function BoutCard({
    variant,
    label,
    fighterA,
    fighterB,
    predictLabel,
    reason,
    onPredict,
    predictRef,
    onOpenFight,
    className,
}: BoutCardProps) {
    if (variant === 'cancelled') {
        return (
            <Card variant="cancelled" className={className}>
                <BoutCancelledBody
                    label={label}
                    fighterA={fighterA}
                    fighterB={fighterB}
                    reason={reason}
                />
            </Card>
        );
    }

    if (variant === 'compact') {
        return (
            <Pressable
                role="link"
                disabled={!onOpenFight}
                onPress={onOpenFight}
                className="active:opacity-70"
            >
                <Card className={className}>
                    <BoutCompactBody
                        label={label}
                        fighterA={fighterA}
                        fighterB={fighterB}
                        predictLabel={predictLabel}
                        onPredict={onPredict}
                        predictRef={predictRef}
                    />
                </Card>
            </Pressable>
        );
    }

    return (
        <Card variant={BIG_CARD_VARIANT[variant]} className={className}>
            <BoutBigBody
                dark={variant === 'dark'}
                main={variant === 'main'}
                label={label}
                fighterA={fighterA}
                fighterB={fighterB}
                predictLabel={predictLabel}
                onPredict={onPredict}
                predictRef={predictRef}
                onOpenFight={onOpenFight}
            />
        </Card>
    );
}

export type { BoutCardProps };
export { BoutCard };
