import type { FeedNotification } from '@/shared/api/mock/notifications-feed/notifications-feed';

const HOUR_MS = 60 * 60 * 1000;

function hoursAgo(now: number, hours: number): string {
    return new Date(now - hours * HOUR_MS).toISOString();
}

function localNoon(year: number, monthIndex: number, day: number): string {
    return new Date(year, monthIndex, day, 12).toISOString();
}

export function seedNotifications(now: number): FeedNotification[] {
    return [
        {
            id: 'gut-check-42-countdown',
            kind: 'event',
            badge: 'GC',
            text: 'Gut Check 42 is 2 weeks out. Tickets are 60% sold.',
            createdAt: hoursAgo(now, 2),
            unread: true,
            target: { type: 'event', slug: null },
        },
        {
            id: 'gut-check-42-card-change',
            kind: 'warn',
            badge: '!',
            text: 'Card change: Rosa Castillo replaces Mia Hart vs. Aliya Nurlanova.',
            createdAt: hoursAgo(now, 5),
            unread: true,
            target: { type: 'event', slug: null },
        },
        {
            id: 'sara-lindqvist-result',
            kind: 'win',
            badge: 'W',
            text: 'Sara Lindqvist won by submission (RNC) in round 2 at Stellar Fights 18.',
            createdAt: localNoon(2026, 10, 14),
            unread: false,
            target: { type: 'fighter', slug: null },
        },
        {
            id: 'marco-reyes-booked',
            kind: 'fighter',
            badge: 'MR',
            text: 'Marco Reyes is booked vs. Daniel Okafor for Gut Check 42.',
            createdAt: localNoon(2026, 10, 10),
            unread: false,
            target: { type: 'fighter', slug: null },
        },
        {
            id: 'stellar-fights-19-announced',
            kind: 'event',
            badge: 'SF',
            text: 'Stellar Fights 19 was announced for Nov 28 in Austin.',
            createdAt: localNoon(2026, 10, 3),
            unread: false,
            target: { type: 'event', slug: null },
        },
    ];
}
