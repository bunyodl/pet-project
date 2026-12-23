import type { WrappedYear } from '@/shared/api/mock/wrapped/wrapped';

export const hasAccuracy = (year: WrappedYear) =>
    year.accuracy.total > 0 && year.accuracy.right > 0;

export const hasStreak = (year: WrappedYear) => year.bestStreak.length > 0;

export const hasRank = (year: WrappedYear) => year.rank.predictors > 0 && year.rank.topPercent > 0;

export const hasScorecards = (year: WrappedYear) => year.scorecards.rounds > 0;
