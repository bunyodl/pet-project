export interface CrowdRow {
    base: number;
    head: number;
    gap: number;
    start: number;
    color: string;
    phones: readonly number[];
    bobMs: number;
}

export const HERO_HEIGHT = 430;
export const CROWD_EDGE = 400;
export const BOX_OVERSHOOT = 6;
export const PHONE_SCREEN_COLOR = '#b8d2ff';

export const CROWD_ROWS: readonly CrowdRow[] = [
    {
        base: 318,
        head: 18,
        gap: 25,
        start: -8,
        color: '#212c4c',
        phones: [3, 9, 13],
        bobMs: 3400,
    },
    {
        base: 350,
        head: 24,
        gap: 33,
        start: -14,
        color: '#12192f',
        phones: [2, 6, 10],
        bobMs: 2900,
    },
    {
        base: 386,
        head: 32,
        gap: 44,
        start: -6,
        color: '#0a0706',
        phones: [1, 5, 7],
        bobMs: 2500,
    },
];

export const PHONE_SHAPE = {
    armTilt: '14deg',
    deviceTilt: '10deg',
    screenOpacity: 0.3,
    radius: 4,
    screenRadius: 2,
} as const;
