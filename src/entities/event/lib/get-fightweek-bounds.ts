/**
 * Returns the inclusive fightweek date window: today (day 0) through day 7.
 */
export function getFightweekBounds(): { today: Date; upperBound: Date } {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const upperBound = new Date(today);
    upperBound.setDate(today.getDate() + 7);

    return { today, upperBound };
}
