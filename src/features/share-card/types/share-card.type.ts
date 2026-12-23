import type { ComponentRef, RefObject } from 'react';
import type { View } from 'react-native';

import type { BadgeIconName, Rarity } from '@/shared/ui/achievement-badge-palette';

export interface CardScore {
    left: number;
    right: number;
}

export interface ShareFighter {
    name: string;
    initials: string;
}

export interface ShareRound {
    round: number;
    score: CardScore;
}

export interface ScorecardShareData {
    fighters: readonly [ShareFighter, ShareFighter];
    eventName: string | null;
    position: string | null;
    rounds: ShareRound[];
    total: CardScore;
    scoredLive: boolean;
    fansAgree: number | null;
}

export interface RecapShareData {
    eventName: string;
    right: number;
    total: number;
    percent: number;
    xp: number;
    dots: { id: number; hit: boolean }[];
}

export interface AchievementShareData {
    name: string;
    icon: BadgeIconName;
    rarity: Rarity;
    rarityLine: string;
}

export interface ShareCardDataByKind {
    'scorecard-story': ScorecardShareData;
    'scorecard-post': ScorecardShareData;
    recap: RecapShareData;
    achievement: AchievementShareData;
}

export type ShareCardKind = keyof ShareCardDataByKind;

export type CaptureKind = ShareCardKind | 'wrapped';

export type ShareCardSpec = {
    [K in ShareCardKind]: { kind: K; data: ShareCardDataByKind[K] };
}[ShareCardKind];

export interface ShareCapture {
    ref: RefObject<ComponentRef<typeof View> | null>;
    share: () => Promise<void>;
    sharing: boolean;
}

export interface ShareImage extends ShareCapture {
    card: ShareCardSpec;
}
