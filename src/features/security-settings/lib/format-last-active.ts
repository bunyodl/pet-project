const DAY_MS = 24 * 60 * 60 * 1000;

export function formatLastActive(lastActiveAt: string, current: boolean, now: number): string {
    if (current) {
        return 'Active now';
    }
    const days = Math.floor((now - Date.parse(lastActiveAt)) / DAY_MS);
    if (days < 1) {
        return 'Today';
    }
    return days === 1 ? '1 day ago' : `${days} days ago`;
}
