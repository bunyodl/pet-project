import { useEffect, useState } from 'react';
import { AppState } from 'react-native';

// The current time in ms, refreshed every stepMs while the app is in the foreground.
export function useNow(stepMs: number) {
    const [now, setNow] = useState(Date.now);

    useEffect(() => {
        let interval: ReturnType<typeof setInterval> | undefined;
        const stop = () => {
            clearInterval(interval);
            interval = undefined;
        };
        const start = () => {
            stop();
            interval = setInterval(() => setNow(Date.now()), stepMs);
        };
        if (AppState.currentState === 'active') start();
        const subscription = AppState.addEventListener('change', status => {
            if (status === 'active') {
                setNow(Date.now());
                start();
            } else {
                stop();
            }
        });
        return () => {
            stop();
            subscription.remove();
        };
    }, [stepMs]);

    return now;
}
