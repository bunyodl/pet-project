import {
    BOX_OVERSHOOT,
    CROWD_EDGE,
    CROWD_ROWS,
    type CrowdRow,
    HERO_HEIGHT,
} from '@/views/onboarding/config/intro-3/crowd-rows';

interface Box {
    left: number;
    top: number;
    width: number;
    height: number;
}

export interface CrowdPhone {
    arm: Box;
    device: Box;
    variant: 'a' | 'b';
}

export interface CrowdPerson {
    key: string;
    box: Box;
    color: string;
    head: number;
    headLeft: number;
    bodyTop: number;
    bobMs: number;
    bobDelayMs: number;
    phone: CrowdPhone | null;
}

const BOB_STEP_MS = 300;
const BOB_STAGGER = 0.37;
const BOB_DELAY_WRAP = 2;

interface PhoneInput {
    row: CrowdRow;
    rowIndex: number;
    index: number;
    width: number;
}

function buildPhone({ row, rowIndex, index, width }: PhoneInput): CrowdPhone {
    const { head } = row;
    const deviceWidth = Math.round(head * 0.62);
    const deviceHeight = Math.round(head * 0.95);

    return {
        arm: {
            left: Math.round(width * 0.72),
            top: Math.round(-head * 0.5),
            width: Math.max(4, Math.round(head * 0.26)),
            height: Math.round(head * 1.5),
        },
        device: {
            left: Math.round(width * 0.72 + head * 0.12),
            top: Math.round(-head * 0.5 - deviceHeight * 0.85),
            width: deviceWidth,
            height: deviceHeight,
        },
        variant: (index + rowIndex) % 2 ? 'b' : 'a',
    };
}

function buildRow(row: CrowdRow, rowIndex: number): CrowdPerson[] {
    const width = Math.round(row.head * 2.1);
    const people: CrowdPerson[] = [];

    for (let i = 0; row.start + i * row.gap < CROWD_EDGE; i++) {
        const top = row.base - row.head + (i % 3) * 3;
        people.push({
            key: `${rowIndex}-${i}`,
            box: {
                left: row.start + i * row.gap + (i % 2 ? 4 : -3),
                top,
                width,
                height: HERO_HEIGHT - top + BOX_OVERSHOOT,
            },
            color: row.color,
            head: row.head,
            headLeft: Math.round((width - row.head) / 2),
            bodyTop: Math.round(row.head * 0.85),
            bobMs: row.bobMs + (i % 4) * BOB_STEP_MS,
            bobDelayMs: Math.round(((i * BOB_STAGGER) % BOB_DELAY_WRAP) * 100) * 10,
            phone: row.phones.includes(i) ? buildPhone({ row, rowIndex, index: i, width }) : null,
        });
    }

    return people;
}

export const CROWD: readonly CrowdPerson[] = CROWD_ROWS.flatMap(buildRow);
