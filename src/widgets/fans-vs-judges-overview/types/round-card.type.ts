import type { FanShare } from '@/shared/api/mock/fans-vs-judges/fans-vs-judges';

export interface RoundCardModel {
    round: number;
    fans: FanShare;
    leftTags: string[];
    rightTags: string[];
    caption: string;
    swing: boolean;
}

export interface FinalCardModel {
    fans: FanShare;
    leftTags: string[];
    rightTags: string[];
    drawLines: string[];
    note: string;
}
