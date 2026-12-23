import type { TierName } from '@/shared/ui/tier-medal';

export interface LeaderboardPerson {
    name: string;
    season: number;
    allTime: number;
    accuracy: number;
    picks: number;
    achievementId: string | null;
}

const TIER_FLOORS: [number, TierName][] = [
    [20000, 'Hall of Famer'],
    [10000, 'Champion'],
    [6000, 'Challenger'],
    [3000, 'Contender'],
    [1000, 'Prospect'],
];

export function tierForXp(totalXp: number): TierName {
    return TIER_FLOORS.find(([floor]) => totalXp >= floor)?.[1] ?? 'Beginner';
}

type PersonRow = [
    name: string,
    season: number,
    allTime: number,
    accuracy: number,
    picks: number,
    achievementId: string | null,
];

function person([
    name,
    season,
    allTime,
    accuracy,
    picks,
    achievementId,
]: PersonRow): LeaderboardPerson {
    return { name, season, allTime, accuracy, picks, achievementId };
}

const TOP_TEN_ROWS: PersonRow[] = [
    ['Dana Whitfield', 1840, 21250, 71.2, 212, 'season-champion'],
    ['Marcus Oyelaran', 1715, 11870, 69.8, 198, 'perfect-night'],
    ['Sofia Brandt', 1660, 7320, 68.4, 187, 'giant-slayer'],
    ['Leo Park', 1490, 10450, 71.2, 176, 'perfect-card'],
    ['Imani Cole', 1425, 9310, 66.9, 170, 'streak-20'],
    ['Tomas Reyes', 1380, 6420, 64.1, 164, 'method-master-200'],
    ['Yuki Tanaka', 1310, 4880, 65.7, 151, null],
    ['Ravi Menon', 1255, 5110, 63.3, 149, 'underdog-hunter-100'],
    ['Elena Kowalski', 1190, 2490, 62.5, 133, null],
    ['Chidi Eze', 1142, 3560, 61.8, 128, 'ringside-judge-100'],
];

const TOP_TEN: LeaderboardPerson[] = TOP_TEN_ROWS.map(person);

const FIRST_NAMES = ['Ava', 'Ben', 'Cleo', 'Diego', 'Esme', 'Finn', 'Gia'];
const LAST_NAMES = ['Alvarez', 'Bennett', 'Choi', 'Dubois', 'Eriksen', 'Fox'];
const ACHIEVEMENT_IDS = [
    'streak-10',
    'underdog-hunter-25',
    'scored-live-10',
    'fight-week',
    'correct-100',
    'one-year',
];
const GENERATED_COUNT = 40;

function generated(index: number): LeaderboardPerson {
    const first = FIRST_NAMES[index % FIRST_NAMES.length];
    const last = LAST_NAMES[index % LAST_NAMES.length];
    const hasBadge = index % 5 !== 4;
    return person([
        `${first} ${last}`,
        1100 - index * 12 - ((index * 7) % 11),
        2000 + ((index * 7919) % 19000),
        Math.round((60 + ((index * 31) % 100) / 10) * 10) / 10,
        30 + ((index * 47) % 300),
        hasBadge ? (ACHIEVEMENT_IDS[index % ACHIEVEMENT_IDS.length] ?? null) : null,
    ]);
}

export const LEADERBOARD_PEOPLE: LeaderboardPerson[] = [
    ...TOP_TEN,
    ...Array.from({ length: GENERATED_COUNT }, (_, index) => generated(index)),
];
