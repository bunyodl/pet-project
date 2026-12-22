const SECONDS_PER_MINUTE = 60;

export function formatControlTime(seconds: number): string {
    const minutes = Math.floor(seconds / SECONDS_PER_MINUTE);
    const rest = String(seconds % SECONDS_PER_MINUTE).padStart(2, '0');
    return `${minutes}:${rest}`;
}
