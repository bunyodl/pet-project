const MS_PER_SECOND = 1000;
const SECONDS_PER_MINUTE = 60;

export function formatCountdown(targetAt: number, now: number): string {
    const seconds = Math.max(0, Math.ceil((targetAt - now) / MS_PER_SECOND));
    const minutes = Math.floor(seconds / SECONDS_PER_MINUTE);
    const rest = String(seconds % SECONDS_PER_MINUTE).padStart(2, '0');
    return `${minutes}:${rest}`;
}
