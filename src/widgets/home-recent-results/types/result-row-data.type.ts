export type ResultFighter = {
    slug: string;
    name: string;
    imageUri: string | null;
};

export type ResultRowData = {
    id: number;
    winner: ResultFighter;
    loser: ResultFighter;
    method: string;
};
