import type { FightSection } from '../../types/fight-section.type';
import { CancelledSection } from './cancelled-section';
import { FansVsJudgesSection } from './fans-vs-judges-section';
import { FightStatsSection } from './fight-stats-section';
import { LiveBannerSection } from './live-banner-section';
import { ResultSection } from './result-section';
import { ScorecardSection } from './scorecard-section';
import { TaleSection } from './tale-section';
import { WhoYouGotSection } from './who-you-got-section';

export const FIGHT_SECTIONS: readonly FightSection[] = [
    { id: 'cancelled', phases: ['cancelled'], Component: CancelledSection },
    { id: 'result', phases: ['after'], Component: ResultSection },
    {
        id: 'live-banner',
        phases: ['in-progress'],
        Component: LiveBannerSection,
    },
    {
        id: 'who-you-got',
        phases: ['before', 'in-progress'],
        Component: WhoYouGotSection,
    },
    {
        id: 'scorecard',
        phases: ['before', 'in-progress', 'after'],
        Component: ScorecardSection,
    },
    { id: 'fans-vs-judges', phases: ['after'], Component: FansVsJudgesSection },
    {
        id: 'stats',
        phases: ['in-progress', 'after'],
        Component: FightStatsSection,
    },
    {
        id: 'tale-of-the-tape',
        phases: ['before', 'after'],
        Component: TaleSection,
    },
];
