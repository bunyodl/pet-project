import type { WrappedSlide } from '../types/wrapped-slide.type';
import { PlaceholderSlide } from '../ui/slides/placeholder-slide';
import { SlideIntro } from '../ui/slides/slide-01-intro';
import { SlidePicks } from '../ui/slides/slide-02-picks';
import { SlideAccuracy } from '../ui/slides/slide-03-accuracy';
import { SlideBestCall } from '../ui/slides/slide-04-best-call';
import { SlideFighterOrg } from '../ui/slides/slide-05-fighter-org';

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
        Content: PlaceholderSlide,
        hasData: year => year.tierJourney.xpEarned > 0,
    },
    {
        slide: 7,
        Content: PlaceholderSlide,
        hasData: year => year.scorecards.rounds > 0,
    },
    {
        slide: 8,
        Content: PlaceholderSlide,
        hasData: year => year.rank.predictors > 0,
    },
    {
        slide: 9,
        Content: PlaceholderSlide,
        hasData: year => year.title !== null,
    },
    {
        slide: 10,
        Content: PlaceholderSlide,
        hasData: year => year.summary.picks > 0,
    },
];
