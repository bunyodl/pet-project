import { DAY_MS, HOUR_MS, MINUTE_MS } from '@/shared/config/kit/offline-banner';

export function updatedAgo(age: number): string {
    if (age < MINUTE_MS) {
        return 'just now';
    }
    if (age < HOUR_MS) {
        return `${Math.floor(age / MINUTE_MS)} min ago`;
    }
    if (age < DAY_MS) {
        return `${Math.floor(age / HOUR_MS)}h ago`;
    }
    const days = Math.floor(age / DAY_MS);
    return days === 1 ? '1 day ago' : `${days} days ago`;
}
