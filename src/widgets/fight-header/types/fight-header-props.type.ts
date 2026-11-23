import type { Href } from 'expo-router';

export interface FightHeaderFighter {
    name: string;
    record: string | null;
    imageUri: string | null;
    href: Href | null;
    isWinner: boolean;
}

export interface FightHeaderStatus {
    text: string;
    tone: 'neutral' | 'live';
}

export interface FightHeaderProps {
    tagLine: string;
    fighters: readonly [FightHeaderFighter, FightHeaderFighter];
    hasWinner: boolean;
    status: FightHeaderStatus | null;
    backLabel: string;
    onBack: () => void;
    onShare: (() => void) | null;
}
