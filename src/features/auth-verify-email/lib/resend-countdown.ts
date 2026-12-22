export const RESEND_COOLDOWN_MS = 60_000;

export function secondsLeft(availableAt: number, now: number): number {
    const left = Math.ceil((availableAt - now) / 1000);
    return Math.min(Math.max(left, 0), RESEND_COOLDOWN_MS / 1000);
}

export function formatCountdown(seconds: number): string {
    const rest = String(seconds % 60).padStart(2, '0');
    return `${Math.floor(seconds / 60)}:${rest}`;
}
