const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

interface CountdownTime {
    days: number;
    hours: number;
    minutes: number;
    started: boolean;
    soon: boolean;
}

const pad = (value: number): string => String(value).padStart(2, '0');

function countdownTime(startsAt: number, now: number): CountdownTime {
    const remaining = startsAt - now;
    const started = remaining <= 0;
    return {
        days: Math.floor(remaining / DAY),
        hours: Math.floor((remaining % DAY) / HOUR),
        minutes: Math.floor((remaining % HOUR) / MINUTE),
        started,
        soon: !started && remaining < HOUR,
    };
}

export type { CountdownTime };
export { countdownTime, pad };
