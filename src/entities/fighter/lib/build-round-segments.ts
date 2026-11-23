import { getOrdinalSuffix } from '@/entities/fighter/lib/get-ordinal-suffix';
import { pluralize } from '@/entities/fighter/lib/pluralize';

import type { MethodStatsResponse } from '../types/fighting-record-details-response.type';

export interface RoundSegment {
    round: number | null;
    count: number;
    tooltip: string;
}

export function getSegmentOpacity(
    segment: RoundSegment,
    segments: RoundSegment[],
): number {
    const maxRound = segments.reduce(
        (max, { round }) => Math.max(max, round ?? 0),
        0,
    );
    const hasUnknown = segments.some(({ round }) => round === null);
    const steps = Math.max(maxRound + (hasUnknown ? 1 : 0), 1);

    if (segment.round === null) return 1 / steps;
    return (steps - segment.round + 1) / steps;
}

export function buildRoundSegments(
    method: MethodStatsResponse,
    methodLabel: string,
): RoundSegment[] {
    const segments: RoundSegment[] = (method.byRound ?? []).map(
        ({ round, count }) => ({
            round,
            count,
            tooltip: `${pluralize(count, methodLabel)} in ${String(round)}${getOrdinalSuffix(round)} round`,
        }),
    );

    const unknownRound = method.unknownRound ?? 0;
    if (unknownRound > 0) {
        segments.push({
            round: null,
            count: unknownRound,
            tooltip: `${pluralize(unknownRound, methodLabel)} in unknown round`,
        });
    }

    return segments;
}
