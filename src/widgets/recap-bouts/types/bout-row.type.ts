export interface BoutRowData {
    id: number;
    right: boolean;
    pick: string;
    result: string;
    xp: string;
}

export interface BoutGroup {
    title: string;
    rows: BoutRowData[];
}
