import { MONTH_NAMES } from '@/shared/config/kit/date-tile';

export function readDate(month: string, day: string) {
    const prefix = month.slice(0, 3).toLowerCase();
    const name = MONTH_NAMES.find(candidate => candidate.slice(0, 3).toLowerCase() === prefix);
    return `${name ?? month} ${Number(day) || day}`;
}
