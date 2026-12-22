import type { FightingRecordDetailsResponse } from '@/shared/types/fight/fighting-record-details-response.type';

type StatKey = Extract<
    keyof FightingRecordDetailsResponse,
    | 'slpm'
    | 'sapm'
    | 'strAcc'
    | 'strDef'
    | 'tdAvg'
    | 'tdAcc'
    | 'tdDef'
    | 'subAvg'
>;

export type StatTileConfig = {
    key: StatKey;
    label: string;
    kind: 'rate' | 'percent';
};

export const STAT_GROUPS: readonly {
    title: string;
    tiles: readonly StatTileConfig[];
}[] = [
    {
        title: 'Striking',
        tiles: [
            {
                key: 'slpm',
                label: 'Significant strikes landed per minute',
                kind: 'rate',
            },
            {
                key: 'sapm',
                label: 'Significant strikes absorbed per minute',
                kind: 'rate',
            },
            { key: 'strAcc', label: 'Striking accuracy', kind: 'percent' },
            { key: 'strDef', label: 'Strikes defended', kind: 'percent' },
        ],
    },
    {
        title: 'Grappling',
        tiles: [
            { key: 'tdAvg', label: 'Takedowns per 15 minutes', kind: 'rate' },
            { key: 'tdAcc', label: 'Takedown accuracy', kind: 'percent' },
            { key: 'tdDef', label: 'Takedowns defended', kind: 'percent' },
            {
                key: 'subAvg',
                label: 'Submission attempts per 15 minutes',
                kind: 'rate',
            },
        ],
    },
];

const WIN_SUBMISSION_FILL = 'bg-[oklch(0.6_0.15_263)]';
const WIN_DECISION_FILL = 'bg-[oklch(0.8_0.08_263)]';
const LOSS_SUBMISSION_FILL = 'bg-[oklch(0.62_0.17_29)]';
const LOSS_DECISION_FILL = 'bg-[oklch(0.8_0.08_29)]';

export const END_METHODS = [
    {
        key: 'koTko',
        label: 'KO/TKO',
        fill: { wins: 'bg-primary', losses: 'bg-loss' },
    },
    {
        key: 'submissions',
        label: 'Submission',
        fill: { wins: WIN_SUBMISSION_FILL, losses: LOSS_SUBMISSION_FILL },
    },
    {
        key: 'decisions',
        label: 'Decision',
        fill: { wins: WIN_DECISION_FILL, losses: LOSS_DECISION_FILL },
    },
] as const;

export const TILES_PER_ROW = 2;
