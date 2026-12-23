export type HistoryLevel = 'pro' | 'amateur';

export type HistoryFilter = 'all' | 'wins' | 'losses' | 'title';

export type HistoryResult = 'W' | 'L' | 'D' | 'NC' | 'C' | null;

export interface HistoryRow {
    id: number;
    result: HistoryResult;
    opponentName: string;
    isForTitle: boolean;
    method: string | null;
    eventName: string;
    eventSlug: string;
    date: Date | null;
}

export interface HistoryYearGroup {
    key: string;
    label: string;
    rows: HistoryRow[];
}
