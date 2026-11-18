import type { EventCardType, EventStatus } from '@/entities/event';

import {
    PREDICTED_METHODS,
    type PredictedMethod,
} from '../config/predicted-methods';
import { pushAnalyticsEvent } from './push-analytics-event';

type AnalyticsEventStatus = 'upcoming' | 'live' | 'completed';
type AnalyticsCardSection = 'main' | 'preliminary' | 'postliminary';
type AnalyticsLoginState = 'logged_in' | 'anonymous';
type AnalyticsPredictionType = 'fighter' | 'draw' | 'no_contest';
type AnalyticsPredictionMethod =
    | 'ko_tko'
    | 'submission'
    | 'decision'
    | 'disqualification'
    | 'none';

function toAnalyticsEventStatus(
    status: EventStatus | null,
    startsAt: string | null,
): AnalyticsEventStatus {
    if (status === 'finished' || status === 'cancelled') return 'completed';

    if (startsAt) {
        const eventStart = new Date(startsAt);

        if (
            !Number.isNaN(eventStart.getTime()) &&
            Date.now() >= eventStart.getTime()
        ) {
            return 'live';
        }
    }

    return 'upcoming';
}

function toAnalyticsCardSection(cardType: EventCardType): AnalyticsCardSection {
    if (cardType === 'Preliminary Card') return 'preliminary';
    if (cardType === 'Postliminary Card') return 'postliminary';

    return 'main';
}

function toAnalyticsLoginState(isAuthenticated: boolean): AnalyticsLoginState {
    return isAuthenticated ? 'logged_in' : 'anonymous';
}

function toAnalyticsPredictionType(
    method: PredictedMethod,
): AnalyticsPredictionType {
    if (method === PREDICTED_METHODS.DRAW) return 'draw';
    if (method === PREDICTED_METHODS.NO_CONTEST) return 'no_contest';

    return 'fighter';
}

function toAnalyticsPredictionMethod(
    method: PredictedMethod,
): AnalyticsPredictionMethod {
    switch (method) {
        case PREDICTED_METHODS.KO_TKO:
            return 'ko_tko';
        case PREDICTED_METHODS.SUBMISSION:
            return 'submission';
        case PREDICTED_METHODS.DECISION:
            return 'decision';
        case PREDICTED_METHODS.DISQUALIFICATION:
            return 'disqualification';
        default:
            return 'none';
    }
}

interface TrackPredictionModeOnParams {
    eventId: number;
    status: EventStatus | null;
    startsAt: string | null;
    isAuthenticated: boolean;
}

/** User activated Prediction Mode on an event page. */
export function trackPredictionModeOn({
    eventId,
    status,
    startsAt,
    isAuthenticated,
}: TrackPredictionModeOnParams) {
    pushAnalyticsEvent({
        event: 'prediction_mode_on',
        event_id: String(eventId),
        event_status: toAnalyticsEventStatus(status, startsAt),
        login_state: toAnalyticsLoginState(isAuthenticated),
    });
}

interface TrackPredictionPickStartParams {
    eventId: number;
    fightId: number;
    cardType: EventCardType;
    isAuthenticated: boolean;
}

/** User opened the prediction picker for a fight. */
export function trackPredictionPickStart({
    eventId,
    fightId,
    cardType,
    isAuthenticated,
}: TrackPredictionPickStartParams) {
    pushAnalyticsEvent({
        event: 'prediction_pick_start',
        event_id: String(eventId),
        bout_id: String(fightId),
        card_section: toAnalyticsCardSection(cardType),
        login_state: toAnalyticsLoginState(isAuthenticated),
    });
}

type AnalyticsSubmissionType = 'new' | 'edit';

interface TrackPredictionSubmitParams {
    eventId: number;
    fightId: number;
    cardType: EventCardType;
    predictedMethod: PredictedMethod;
    submissionType: AnalyticsSubmissionType;
    isAuthenticated: boolean;
}

/** Prediction was successfully saved (created or updated). */
export function trackPredictionSubmit({
    eventId,
    fightId,
    cardType,
    predictedMethod,
    submissionType,
    isAuthenticated,
}: TrackPredictionSubmitParams) {
    pushAnalyticsEvent({
        event: 'prediction_submit',
        event_id: String(eventId),
        bout_id: String(fightId),
        card_section: toAnalyticsCardSection(cardType),
        prediction_type: toAnalyticsPredictionType(predictedMethod),
        prediction_method: toAnalyticsPredictionMethod(predictedMethod),
        submission_type: submissionType,
        login_state: toAnalyticsLoginState(isAuthenticated),
    });
}
