import type { WrappedYear } from '@/shared/api/mock/wrapped/wrapped';

export const wrappedData: WrappedYear = {
    year: 2026,
    summary: { picks: 214, events: 38 },
    picksPerMonth: [4, 6, 9, 14, 12, 18, 22, 16, 24, 28, 31, 30],
    busiestMonth: 'November',
    accuracy: { percent: 64, right: 137, total: 214 },
    bestStreak: { length: 11, fromMonth: 'March', toMonth: 'May' },
    bestCall: {
        winner: { name: 'Daniel Okafor', initials: 'DO' },
        loser: { name: 'Marco Reyes', initials: 'MR' },
        method: 'split decision',
        eventName: 'Gut Check 42',
        fansPickedWinnerPercent: 28,
        underdogWins: 9,
    },
    fighterOfTheYear: {
        fighter: { name: 'Aliya Nurlanova', initials: 'AN' },
        timesPicked: 12,
        timesRight: 10,
        record: { wins: 4, losses: 0 },
    },
    organizationOfTheYear: { name: 'Gut Check', initials: 'GC', events: 19 },
    tierJourney: {
        from: 'Prospect',
        to: 'Contender',
        xpEarned: 4820,
        next: 'Challenger',
        xpToNext: 1880,
    },
    scorecards: {
        rounds: 46,
        fights: 17,
        agreeWithJudgesPercent: 71,
        tenEightPercent: 13,
        robberyCalls: 2,
    },
    rank: {
        topPercent: 12,
        predictors: 18400,
        outPicked: 16190,
        bestMonthlyRank: 214,
        bestMonth: 'October',
        achievementsUnlocked: 15,
        achievementsTotal: 50,
    },
    title: {
        name: 'The Underdog Whisperer',
        reason: '9 underdog wins called. You trust the fighter the crowd forgets.',
    },
    otherTitles: [
        'Finish Hunter',
        'The Strict Judge',
        'Mr. Consistent',
        'Main Event Specialist',
    ],
};
