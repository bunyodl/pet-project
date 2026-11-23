import { useState } from 'react';

import { useNow } from '@/shared/hooks/use-now';

import { RESEND_COOLDOWN_MS, secondsLeft } from '../../lib/resend-countdown';

export function useResendCooldown(startRunning: boolean) {
    const [availableAt, setAvailableAt] = useState(() =>
        startRunning ? Date.now() + RESEND_COOLDOWN_MS : 0,
    );
    const now = useNow(1000);

    return {
        seconds: secondsLeft(availableAt, now),
        restart: () => setAvailableAt(Date.now() + RESEND_COOLDOWN_MS),
    };
}
