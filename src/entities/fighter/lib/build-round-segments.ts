import { getOrdinalSuffix } from '@/entities/fighter/lib/get-ordinal-suffix';
import { pluralize } from '@/entities/fighter/lib/pluralize';

import type { MethodStatsResponse } from '../types/fighting-record-details-response.type';

/**
 * A single per-round slice of a finish-method bar.
 */
export interface RoundSegment {
    /** Round number, or null for the unknown-round segment */
    round: number | null;
    /** Number of finishes in this segment */
    count: number;
    /** Text for the bar's accessibility label, e.g. "4 KO/TKOs in 2nd round" */
    tooltip: string;
}

/**
 * Computes the fill opacity for a round segment.
 *
 * Opacity steps are spread evenly across the bar's round count so every round
 * keeps its own shade: with rounds up to 3 the steps are 100/66/33%, up to 5
 * they are 100/80/60/40/20%, and so on for longer fights. The unknown-round
 * segment always takes one extra step below the last round so it stays the
 * faintest slice.
 *
 * @param segment - Segment to shade.
 * @param segments - Full segment list the bar renders, used to size the steps.
 * @returns Opacity in the (0, 1] range for the segment's round.
 */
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

/**
 * Builds the per-round bar segments for a finish method.
 *
 * Segments follow the API's byRound order (ascending, rounds without finishes
 * are already omitted) with an extra trailing segment for finishes whose round
 * was never recorded. Returns an empty array when the method has no round
 * data, so callers can fall back to a plain bar. Responses served before the
 * round-stats API change (stale caches, environments still on the old shape)
 * carry no byRound/unknownRound at all and also fall back to the plain bar.
 *
 * @param method - Method stats holding the per-round breakdown.
 * @param methodLabel - Display label used in tooltips, e.g. "KO/TKO".
 * @returns Segments sized by count, each with its own tooltip text.
 */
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
