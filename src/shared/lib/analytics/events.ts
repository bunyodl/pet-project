export type ScreenName = `/${string}`;

type NoFields = Record<string, never>;

type PickMethod =
    | 'KO/TKO'
    | 'Submission'
    | 'Decision'
    | 'Disqualification'
    | 'Draw'
    | 'No Contest';

type BoutRef = { event_id: number; bout_id: number };

type FollowFields = { kind: 'fighter' | 'organization' };

type LockFields = { rounds: number; scored_live: boolean };

export type AnalyticsEventMap = {
    sign_in: { method: 'email' | 'google' | 'apple' };
    sign_up: NoFields;
    pick_start: BoutRef;
    pick_submit: BoutRef & { method: PickMethod };
    follow: FollowFields;
    unfollow: FollowFields;
    event_saved: NoFields;
    reminder_set: { lead_minutes: number };
    score_round_locked: LockFields;
    card_locked: LockFields;
    share: { kind: 'scorecard' | 'recap' | 'achievement' | 'wrapped' };
    wrapped_opened: NoFields;
    search: {
        scope: 'all' | 'fighters' | 'events' | 'organizations';
        result_count: number;
    };
    screen_view: { name: ScreenName };
};

export type AnalyticsEventName = keyof AnalyticsEventMap;

export type AnalyticsPayload<N extends AnalyticsEventName> =
    AnalyticsEventMap[N];
