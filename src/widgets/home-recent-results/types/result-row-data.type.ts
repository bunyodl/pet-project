export interface ResultFighter {
    slug: string;
    name: string;
    imageUri: string | null;
}

export interface ResultRowData {
    id: number;
    winner: ResultFighter;
    loser: ResultFighter;
    method: string;
}
