export interface StatTile {
    key: string;
    value: string;
    label: string;
    percent: number | null;
}

export interface StatSection {
    title: string;
    tiles: StatTile[];
}

export interface FightEndSegment {
    key: string;
    label: string;
    count: number;
    fill: string;
}

export interface FightEndRow {
    key: 'wins' | 'losses';
    label: string;
    total: number;
    segments: FightEndSegment[];
}
