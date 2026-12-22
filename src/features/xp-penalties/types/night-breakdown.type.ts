export interface NightBreakdown {
    total: number;
    correct: number;
    underdogBonus: number;
    earned: number;
    wrong: number;
    lost: number;
    lostEach: number | null;
    protectedMisses: number;
    protectedUnderdogOnly: boolean;
    net: number;
}
