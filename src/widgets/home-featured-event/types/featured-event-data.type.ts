export type LiveBout = { current: number; total: number };

export type FeaturedEventData = {
    slug: string;
    name: string;
    title: string;
    imageUri: string | null;
    featured: boolean;
    startsAt: number | null;
    lockAt: number | null;
    whenLine: string;
    timeText: string | null;
    boutCount: number;
    predictionsOpen: boolean;
};
