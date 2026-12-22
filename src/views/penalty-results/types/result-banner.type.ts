export type ResultTone = 'win' | 'loss' | 'neutral' | 'floor';

export interface ResultBanner {
    message: string;
    badge: string;
    tone: ResultTone;
}
