import type { WrappedSlide } from '../types/wrapped-slide.type';
import { PlaceholderSlide } from '../ui/slides/placeholder-slide';

export const WRAPPED_SLIDES: WrappedSlide[] = [
    {
        slide: 1,
        Content: PlaceholderSlide,
        hasData: year => year.summary.picks > 0,
    },
    {
        slide: 2,
        Content: PlaceholderSlide,
        hasData: year => year.picksPerMonth.some(picks => picks > 0),
    },
    {
        slide: 3,
        Content: PlaceholderSlide,
        hasData: year => year.accuracy.total > 0,
    },
    {
        slide: 4,
        Content: PlaceholderSlide,
        hasData: year => year.bestCall !== null,
    },
    {
        slide: 5,
        Content: PlaceholderSlide,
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
