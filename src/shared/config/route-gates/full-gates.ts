import type { ScreenGate } from './screen-gate';

export const FULL_GATES: ScreenGate[] = [
    { flag: 'search', screens: ['search'] },
    { flag: 'recap', screens: ['recap/[eventSlug]'] },
    { flag: 'myPredictions', screens: ['unlock'] },
    { flag: 'fansVsJudges', screens: ['fans-vs-judges/[fightId]'] },
    { flag: 'shareCards', screens: ['share/[fightId]'] },
    {
        flag: 'penalties',
        screens: [
            'penalty/intro',
            'penalty/pick',
            'penalty/results',
            'penalty/recap',
        ],
    },
    {
        flag: 'wrapped',
        screens: ['wrapped/invite', 'wrapped/[slide]', 'wrapped/share'],
    },
];
