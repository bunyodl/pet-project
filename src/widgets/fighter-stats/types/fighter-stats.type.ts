export type StatTile = {
    key: string;
    value: string;
    label: string;
    percent: number | null;
};

export type StatSection = {
    title: string;
    tiles: StatTile[];
};

export type FightEndSegment = {
    key: string;
    label: string;
    count: number;
    fill: string;
};

export type FightEndRow = {
    key: 'wins' | 'losses';
    label: string;
    total: number;
    segments: FightEndSegment[];
};
