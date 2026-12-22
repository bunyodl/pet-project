import { HOURS_PER_DAY, MS_PER_HOUR } from '../config/leaderboard-config';

export function formatSeasonEnd(endsAt: string, now: number) {
    const hoursLeft = Math.max(0, Date.parse(endsAt) - now) / MS_PER_HOUR;
    if (hoursLeft <= HOURS_PER_DAY) {
        return `Final results in ${Math.max(1, Math.ceil(hoursLeft))}h`;
    }
    const days = Math.floor(hoursLeft / HOURS_PER_DAY);
    const hours = Math.floor(hoursLeft % HOURS_PER_DAY);
    return `Ends in ${days}d ${hours}h`;
}
