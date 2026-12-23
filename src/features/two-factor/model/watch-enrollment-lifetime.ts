import { AppState } from 'react-native';

import { AWAY_LIMIT_MS } from '@/features/two-factor/config/enrollment-limits';

import { onSessionEnded } from '@/shared/lib/session/session-store';

export function watchEnrollmentLifetime(onExpire: () => void): () => void {
    let leftAt: number | null = null;
    const appState = AppState.addEventListener('change', status => {
        if (status !== 'active') {
            leftAt ??= Date.now();
            return;
        }
        if (leftAt !== null && Date.now() - leftAt > AWAY_LIMIT_MS) {
            onExpire();
        }
        leftAt = null;
    });
    const sessionEnd = onSessionEnded(onExpire);

    return () => {
        appState.remove();
        sessionEnd();
    };
}
