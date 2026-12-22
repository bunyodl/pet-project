import type { WrappedSlide } from '../types/wrapped-slide.type';
import { SlideIntro } from '../ui/slides/slide-01-intro';
import { SlidePicks } from '../ui/slides/slide-02-picks';
import { SlideAccuracy } from '../ui/slides/slide-03-accuracy';
import { SlideBestCall } from '../ui/slides/slide-04-best-call';
import { SlideFighterOrg } from '../ui/slides/slide-05-fighter-org';
import { SlideTierJourney } from '../ui/slides/slide-06-tier-journey';
import { SlideScorecards } from '../ui/slides/slide-07-scorecards';
import { SlideRank } from '../ui/slides/slide-08-rank';
import { SlideTitle } from '../ui/slides/slide-09-title';
import { SlideYourYear } from '../ui/slides/slide-10-your-year';
import { SlideYourYearFooter } from '../ui/slides/slide-10-your-year-footer';

export const WRAPPED_SLIDES: WrappedSlide[] = [
    {
        slide: 1,
        Content: SlideIntro,
        hasData: year => year.summary.picks > 0,
    },
    {
        slide: 2,
        Content: SlidePicks,
        hasData: year =>
            year.summary.picks > 0 &&
            year.picksPerMonth.some(picks => picks > 0),
    },
    {
        slide: 3,
        Content: SlideAccuracy,
        hasData: year => year.accuracy.total > 0 && year.accuracy.right > 0,
    },
    {
        slide: 4,
        Content: SlideBestCall,
        hasData: year => (year.bestCall?.underdogWins ?? 0) > 0,
    },
    {
        slide: 5,
        Content: SlideFighterOrg,
        hasData: year => year.fighterOfTheYear !== null,
    },
    {
        slide: 6,
        Content: SlideTierJourney,
        hasData: year => year.tierJourney.from !== year.tierJourney.to,
    },
    {
        slide: 7,
        Content: SlideScorecards,
        hasData: year => year.scorecards.rounds > 0,
    },
    {
        slide: 8,
        Content: SlideRank,
        hasData: year => year.rank.predictors > 0,
    },
    {
        slide: 9,
        Content: SlideTitle,
        hasData: year => year.title !== null,
    },
    {
        slide: 10,
        Content: SlideYourYear,
        Footer: SlideYourYearFooter,
        hasData: year => year.summary.picks > 0,
    },
];
