import { type ComponentRef, useRef, useState } from 'react';
import type { View } from 'react-native';

import type { PredictedMethod } from '@/entities/prediction';

import { BonusChips } from '@/shared/ui/bonus-chips';
import { Text } from '@/shared/ui/text';

import { METHOD_XP, UNDERDOG_XP, WINNER_XP } from '../config/pick-rules';
import { formatLockCountdown } from '../lib/format-lock-countdown';
import { ConfirmLockDialog } from './confirm-lock-dialog';
import { LockInButton } from './lock-in-button';
import { MethodButtons } from './method-buttons';
import { RiskRowOutlet } from './risk-row-outlet';

interface ChoosingStateProps {
    method: PredictedMethod | null;
    underdogPicked: boolean;
    ctaLabel: string;
    pickLine: string | null;
    lockAt: number | null;
    now: number;
    confirm: boolean;
    pending: boolean;
    picksSettled: boolean;
    onMethod: (method: PredictedMethod) => void;
    onLockIn: () => void;
}

export function ChoosingState({
    method,
    underdogPicked,
    ctaLabel,
    pickLine,
    lockAt,
    now,
    confirm,
    pending,
    picksSettled,
    onMethod,
    onLockIn,
}: ChoosingStateProps) {
    const [confirming, setConfirming] = useState(false);
    const openerRef = useRef<ComponentRef<typeof View>>(null);

    return (
        <>
            <MethodButtons selected={method} onSelect={onMethod} />
            <BonusChips
                winnerXp={WINNER_XP}
                methodXp={METHOD_XP}
                underdogXp={underdogPicked ? UNDERDOG_XP : undefined}
            />
            <RiskRowOutlet underdog={underdogPicked} />
            <LockInButton
                ref={openerRef}
                label={ctaLabel}
                ready={pickLine !== null && picksSettled}
                pending={pending}
                onPress={confirm ? () => setConfirming(true) : onLockIn}
            />
            {lockAt === null ? null : (
                <Text className="text-caption text-text-muted text-center">
                    {`Picks lock in ${formatLockCountdown(lockAt, now)} · you can change it until then`}
                </Text>
            )}
            <ConfirmLockDialog
                open={confirming}
                pickLine={pickLine ?? ''}
                onOpenChange={setConfirming}
                onConfirm={onLockIn}
                returnFocusRef={openerRef}
            />
        </>
    );
}
