import { type ComponentRef, useRef, useState } from 'react';
import type { View } from 'react-native';

import type { NextStep } from '../lib/next-step';
import { LockCardCta } from './lock-card-cta';
import { LockCardDialog } from './lock-card-dialog';

interface LockCardControlsProps {
    label: string;
    step: NextStep;
    online: boolean;
    loading: boolean;
    onNextRound: () => void;
    onLock: () => void;
}

export function LockCardControls({
    label,
    step,
    online,
    loading,
    onNextRound,
    onLock,
}: LockCardControlsProps) {
    const [confirming, setConfirming] = useState(false);
    const openerRef = useRef<ComponentRef<typeof View>>(null);

    return (
        <>
            <LockCardCta
                ref={openerRef}
                label={label}
                ready={step !== 'pick'}
                online={online || step === 'next-round'}
                loading={loading}
                onPress={() => (step === 'next-round' ? onNextRound() : setConfirming(true))}
            />
            <LockCardDialog
                open={confirming}
                onOpenChange={setConfirming}
                returnFocusRef={openerRef}
                onConfirm={() => {
                    setConfirming(false);
                    onLock();
                }}
            />
        </>
    );
}
