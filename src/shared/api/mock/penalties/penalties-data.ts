import type {
    Penalties,
    PenaltyNightPick,
    PenaltyStanding,
} from '@/shared/api/mock/penalties/penalties';

const FLOOR_XP = 2000;

type PickRow = [
    id: string,
    bout: string,
    choice: string,
    outcome: PenaltyNightPick['outcome'],
    xpEarned: number,
    underdog?: boolean,
];

function pick([id, bout, choice, outcome, xpEarned, underdog = false]: PickRow): PenaltyNightPick {
    return {
        id,
        initials: id,
        bout,
        pick: choice,
        underdog,
        outcome,
        xpEarned,
    };
}

const PICK_ROWS: PickRow[] = [
    ['MR', 'Reyes vs. Okafor', 'Reyes by KO/TKO', 'exact', 15],
    ['AN', 'Nurlanova vs. Castillo', 'Nurlanova by Decision', 'winner', 10],
    ['CB', 'Volkov vs. Bauer', 'Bauer (underdog) by Sub', 'wrong', 0, true],
    ['KM', 'Mori vs. Ferreira', 'Mori by KO/TKO', 'wrong', 0],
    ['TA', 'Aguilar vs. Pike', 'Pike (underdog) by KO/TKO', 'exact', 20, true],
    ['JS', 'Silva vs. Grant', 'Silva by Submission', 'exact', 15],
    ['EL', 'Hart vs. Lindqvist', 'Lindqvist (underdog) by Decision', 'winner', 15, true],
    ['RD', 'Duarte vs. Kim', 'Duarte by KO/TKO', 'exact', 15],
    ['LO', 'Ortiz vs. Brennan', 'Ortiz by Decision', 'exact', 15],
    ['PV', 'Vance vs. Moreau', 'Vance by Submission', 'wrong', 0],
    ['NB', 'Novak vs. Ruiz', 'Novak by Decision', 'wrong', 0],
];

const PICKS: PenaltyNightPick[] = PICK_ROWS.map(pick);

const STANDING: PenaltyStanding = {
    tier: 'Contender',
    level: 11,
    totalXp: 2346,
    levelStartXp: FLOOR_XP,
    nextLevelXp: 2500,
    winStreak: 3,
    wins: 162,
    losses: 98,
    accuracy: 62.3,
};

export const PENALTIES: Penalties = {
    standing: STANDING,
    night: { eventName: 'Gut Check 42', xpBefore: 2247, picks: PICKS },
};

export const PENALTIES_AT_FLOOR: Penalties = {
    standing: { ...STANDING, totalXp: FLOOR_XP },
    night: { ...PENALTIES.night, xpBefore: FLOOR_XP },
};
