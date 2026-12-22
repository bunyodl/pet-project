/// <reference types="node" />
import {
    persistQueryClientRestore,
    persistQueryClientSave,
} from '@tanstack/react-query-persist-client';

import {
    makeQueryClient,
    QUERY_CACHE_MAX_AGE_MS,
} from '@/shared/api/query-client';
import {
    getCacheBuster,
    QUERY_CACHE_MAX_CHARS,
    QUERY_CACHE_STORAGE_KEY,
    queryPersistOptions,
} from '@/shared/lib/offline/query-persistence';
import { OFFLINE_ACTION_MESSAGE } from '@/shared/lib/offline/require-online';
import { queryCacheStorage } from '@/shared/lib/offline/storage';
import { NEEDS_CONNECTION_MESSAGE } from '@/shared/ui/offline-disabled-button';

import { read } from '@/tests/helpers/architecture';
import { appFiles, callsByFile } from '@/tests/helpers/call-sites';
import { createTestQueryClient } from '@/tests/mocks/render-with-providers';

jest.mock('expo-constants', () => {
    const actual = jest.requireActual('expo-constants');
    const installed = { version: '1.0.0' };
    return {
        ...actual,
        __esModule: true,
        installed,
        default: new Proxy(actual.default, {
            get: (target, prop) =>
                prop === 'expoConfig'
                    ? { ...target.expoConfig, version: installed.version }
                    : Reflect.get(target, prop),
        }),
    };
});

const { installed } = jest.requireMock<{ installed: { version: string } }>(
    'expo-constants',
);

type NotSavedReason =
    | 'mock data'
    | 'search'
    | 'picker'
    | 'session list'
    | 'phone store'
    | 'device state'
    | 'one-time link';
type Verdict = 'saved' | `not-saved: ${NotSavedReason}`;

const QUERIES: Record<string, Verdict> = {
    'app/dev/fight-scoring.tsx': 'not-saved: mock data',
    'app/dev/perf.tsx': 'not-saved: phone store',
    'src/entities/event/model/hooks/use-get-event-details.ts': 'saved',
    'src/entities/event/model/hooks/use-get-event-fight.ts': 'saved',
    'src/entities/event/model/hooks/use-get-events-infinite.ts': 'saved',
    'src/entities/fighter/model/hooks/use-get-fighter-details.ts': 'saved',
    'src/entities/organization/model/hooks/use-get-organization-details.ts':
        'saved',
    'src/entities/organization/model/hooks/use-get-organization-events-infinite.ts':
        'saved',
    'src/entities/organization/model/hooks/use-get-organization-events.ts':
        'saved',
    'src/entities/prediction/model/hooks/use-get-event-prediction-stats.ts':
        'saved',
    'src/entities/prediction/model/hooks/use-get-fight-prediction-stats.ts':
        'saved',
    'src/entities/prediction/model/hooks/use-get-user-event-predictions.ts':
        'saved',
    'src/entities/prediction/model/hooks/use-get-user-picks-infinite.ts':
        'saved',
    'src/entities/prediction/model/hooks/use-get-user-picks.ts': 'saved',
    'src/entities/prediction/model/hooks/use-get-user-prediction-profile.ts':
        'saved',
    'src/entities/region/model/hooks/use-get-regions.ts': 'saved',
    'src/entities/user/model/hooks/use-sign-in-methods.ts':
        'not-saved: session list',
    'src/features/achievement-pins/model/hooks/use-achievement-pins.ts':
        'not-saved: mock data',
    'src/features/auth-verify-email/model/hooks/use-verify-email-query.ts':
        'not-saved: one-time link',
    'src/features/event-reminder/model/hooks/use-event-reminder.ts':
        'not-saved: phone store',
    'src/features/event-reminder/model/hooks/use-notification-permission.ts':
        'not-saved: device state',
    'src/features/face-id-lock/model/hooks/use-biometric-kind.ts':
        'not-saved: device state',
    'src/features/follow/model/hooks/use-follow-state.ts':
        'not-saved: phone store',
    'src/features/notification-settings/model/hooks/use-notification-settings.ts':
        'not-saved: mock data',
    'src/features/notifications-feed/model/hooks/use-feed-items.ts':
        'not-saved: mock data',
    'src/features/notifications-feed/model/hooks/use-read-ids.ts':
        'not-saved: phone store',
    'src/features/offline-data/model/hooks/use-keep-pages-for-offline.ts':
        'not-saved: phone store',
    'src/features/offline-data/model/hooks/use-offline-data-size.ts':
        'not-saved: phone store',
    'src/features/prediction-recap/model/hooks/use-last-seen-level.ts':
        'not-saved: phone store',
    'src/features/prediction-settings/model/hooks/use-prediction-settings.ts':
        'not-saved: phone store',
    'src/features/profile-settings/model/hooks/use-profile-extras.ts':
        'not-saved: phone store',
    'src/features/profile-settings/model/hooks/use-username-availability.ts':
        'not-saved: picker',
    'src/features/save-event/model/hooks/use-saved-events.ts':
        'not-saved: phone store',
    'src/features/score-fight/model/hooks/use-after-fight-card.ts':
        'not-saved: mock data',
    'src/features/score-fight/model/hooks/use-after-fight-judging.ts':
        'not-saved: mock data',
    'src/features/score-fight/model/hooks/use-scorecards.ts':
        'not-saved: mock data',
    'src/features/score-round/model/hooks/use-round-scoring.ts':
        'not-saved: mock data',
    'src/features/score-round/model/hooks/use-round-stats.ts':
        'not-saved: mock data',
    'src/features/score-round/model/hooks/use-saved-rounds.ts':
        'not-saved: mock data',
    'src/features/search-history/model/hooks/use-search-history.ts':
        'not-saved: phone store',
    'src/features/search-results/model/hooks/use-infinite-search.ts':
        'not-saved: search',
    'src/features/security-settings/model/hooks/use-connected-accounts.ts':
        'not-saved: session list',
    'src/features/security-settings/model/hooks/use-sessions.ts':
        'not-saved: session list',
    'src/features/two-factor/model/hooks/use-two-factor-status.ts':
        'not-saved: mock data',
    'src/features/wrapped/model/hooks/use-wrapped-invite.ts':
        'not-saved: phone store',
    'src/features/xp-penalties/model/hooks/use-penalties.ts':
        'not-saved: mock data',
    'src/shared/hooks/use-get-current-user.ts': 'saved',
    'src/shared/hooks/use-infinite-entity-query.ts': 'saved',
    'src/views/achievements/model/hooks/use-achievements.ts':
        'not-saved: mock data',
    'src/views/explore/model/hooks/use-explore-counts.ts': 'saved',
    'src/views/explore/model/hooks/use-trending-searches.ts':
        'not-saved: mock data',
    'src/views/launch/model/hooks/use-intro-seen.ts': 'not-saved: phone store',
    'src/views/launch/model/hooks/use-launch-plan.ts':
        'not-saved: device state',
    'src/views/leaderboard/model/hooks/use-leaderboard.ts':
        'not-saved: mock data',
    'src/views/onboarding/model/hooks/use-personalize-options.ts':
        'not-saved: mock data',
    'src/views/onboarding/model/hooks/use-saved-favourites.ts':
        'not-saved: phone store',
    'src/views/organization/model/hooks/use-organization-roster.ts':
        'not-saved: mock data',
    'src/views/rankings/model/hooks/use-rankings.ts': 'not-saved: mock data',
    'src/views/unlock/model/hooks/use-achievement-unlock.ts':
        'not-saved: mock data',
    'src/views/unlock/model/hooks/use-top-percent.ts': 'not-saved: mock data',
    'src/widgets/events-filter-sheet/model/hooks/use-filtered-event-count.ts':
        'not-saved: picker',
    'src/widgets/events-filter-sheet/model/hooks/use-hub-organizations.ts':
        'saved',
    'src/widgets/events-hub-list/model/hooks/use-live-bout.ts':
        'not-saved: mock data',
    'src/widgets/explore-fighters-list/model/hooks/use-fighters-query.ts':
        'saved',
    'src/widgets/explore-organizations-list/model/hooks/use-organizations-query.ts':
        'saved',
    'src/widgets/fight-fans-vs-judges-card/model/hooks/use-fans-vs-judges.ts':
        'not-saved: mock data',
    'src/widgets/fight-live-banner/model/hooks/use-live-round.ts':
        'not-saved: mock data',
    'src/widgets/home-featured-organizations/model/hooks/use-featured-organizations.ts':
        'saved',
    'src/widgets/home-fighting-this-week/model/hooks/use-fighting-this-week.ts':
        'saved',
    'src/widgets/home-guest-prompt/model/hooks/use-guest-prompt.ts':
        'not-saved: phone store',
    'src/widgets/my-predictions-header/model/hooks/use-season-standing.ts':
        'not-saved: mock data',
    'src/widgets/my-predictions-header/model/hooks/use-trophy-case.ts':
        'not-saved: mock data',
    'src/widgets/profile-header/model/hooks/use-attended-count.ts':
        'not-saved: mock data',
    'src/widgets/profile-prediction-card/model/hooks/use-season-rank.ts':
        'not-saved: mock data',
    'src/widgets/recap-earned/model/hooks/use-earned-tonight.ts':
        'not-saved: mock data',
    'src/widgets/recap-header/model/hooks/use-rank-change.ts':
        'not-saved: mock data',
};

const NOT_SAVED_VIA: Record<string, string> = {
    'src/features/follow/model/hooks/use-follow-state.ts':
        'src/features/follow/model/follow-query.ts',
};

type Guard = 'requireOnline' | 'useOnlineAction' | 'offline button';
type Action =
    | { action: string; refuses: Guard; at: string | string[] }
    | { action: string; worksOffline: string };

const REFUSED_OFFLINE = [
    'predictions',
    'round scoring',
    'Edit Profile',
    'password',
    'email',
    'two-factor',
    'account deletion',
    'sign-out',
    'sign-in',
    'sign-up',
    'password reset',
];

const PICK_SITES = [
    'src/features/predict-pick/model/hooks/use-submit-pick.ts',
    'src/features/predict-pick/model/hooks/use-confirm-pending-pick.ts',
];

const MUTATIONS: Record<string, Action> = {
    'src/entities/prediction/model/hooks/use-create-prediction.ts': {
        action: 'predictions',
        refuses: 'requireOnline',
        at: PICK_SITES,
    },
    'src/entities/prediction/model/hooks/use-update-prediction.ts': {
        action: 'predictions',
        refuses: 'requireOnline',
        at: PICK_SITES,
    },
    'src/features/auth-forgot-password/model/hooks/use-forgot-password-mutation.ts':
        {
            action: 'password reset',
            refuses: 'requireOnline',
            at: 'src/features/auth-forgot-password/ui/forgot-password-form.tsx',
        },
    'src/features/auth-reset-password/model/hooks/use-reset-password-mutation.ts':
        {
            action: 'password reset',
            refuses: 'requireOnline',
            at: 'src/features/auth-reset-password/ui/reset-password-form.tsx',
        },
    'src/features/auth-google/model/hooks/use-link-google-account.ts': {
        action: 'connected accounts',
        refuses: 'useOnlineAction',
        at: 'src/features/auth-google/ui/connected-accounts-content.tsx',
    },
    'src/features/auth-google/model/hooks/use-disconnect-google-mutation.ts': {
        action: 'connected accounts',
        refuses: 'useOnlineAction',
        at: 'src/features/auth-google/ui/connected-accounts-content.tsx',
    },
    'src/features/auth-google/model/hooks/use-google-sign-in-mutation.ts': {
        action: 'sign-in',
        refuses: 'requireOnline',
        at: [
            'src/features/auth-google/model/hooks/use-google-sign-in.ts',
            'src/widgets/social-sign-in/model/hooks/use-social-press.ts',
        ],
    },
    'src/features/auth-apple/model/hooks/use-apple-sign-in-mutation.ts': {
        action: 'sign-in',
        refuses: 'requireOnline',
        at: [
            'src/features/auth-apple/model/hooks/use-apple-sign-in.ts',
            'src/widgets/social-sign-in/model/hooks/use-social-press.ts',
        ],
    },
    'src/features/auth-sign-in/model/hooks/use-sign-in-request.ts': {
        action: 'sign-in',
        refuses: 'requireOnline',
        at: 'src/features/auth-sign-in/ui/sign-in-form.tsx',
    },
    'src/features/auth-sign-in-code/model/hooks/use-verify-sign-in-code.ts': {
        action: 'sign-in',
        refuses: 'requireOnline',
        at: 'src/features/auth-sign-in-code/model/hooks/use-verify-sign-in-code.ts',
    },
    'src/features/auth-sign-up/model/hooks/use-sign-up-mutation.ts': {
        action: 'sign-up',
        refuses: 'requireOnline',
        at: 'src/features/auth-sign-up/ui/sign-up-form.tsx',
    },
    'src/features/auth-verify-email/model/hooks/use-resend-mutation.ts': {
        action: 'email',
        refuses: 'requireOnline',
        at: 'src/features/auth-verify-email/ui/inbox-state.tsx',
    },
    'src/features/auth-sign-out/model/hooks/use-logout-mutation.ts': {
        action: 'sign-out',
        refuses: 'offline button',
        at: 'src/features/auth-sign-out/ui/sign-out-button.tsx',
    },
    'src/features/delete-account/model/hooks/use-delete-account-mutation.ts': {
        action: 'account deletion',
        refuses: 'offline button',
        at: 'src/features/delete-account/ui/delete-account-button.tsx',
    },
    'src/features/profile-settings/model/hooks/use-update-profile-settings-mutation.ts':
        {
            action: 'Edit Profile',
            refuses: 'offline button',
            at: 'src/features/profile-settings/ui/edit-profile-form.tsx',
        },
    'src/features/score-fight/model/hooks/use-lock-after-card.ts': {
        action: 'round scoring',
        refuses: 'requireOnline',
        at: 'src/features/score-fight/ui/score-fight-content.tsx',
    },
    'src/features/score-round/model/hooks/use-lock-round.ts': {
        action: 'round scoring',
        refuses: 'requireOnline',
        at: 'src/features/score-round/ui/score-round-content.tsx',
    },
    'src/features/security-settings/model/hooks/use-revoke-other-sessions.ts': {
        action: 'sign-out',
        refuses: 'offline button',
        at: 'src/views/settings-security/ui/sign-out-others-button.tsx',
    },
    'src/features/security-settings/model/hooks/use-revoke-session.ts': {
        action: 'sign-out',
        refuses: 'offline button',
        at: 'src/views/settings-security/ui/sessions-group.tsx',
    },
    'src/features/security-settings/model/hooks/use-send-verification-email.ts':
        {
            action: 'email',
            refuses: 'offline button',
            at: 'src/views/settings-security/ui/account-group.tsx',
        },
    'src/features/security-settings/model/hooks/use-set-password-link-mutation.ts':
        {
            action: 'password',
            refuses: 'requireOnline',
            at: 'src/features/security-settings/ui/set-password-prompt.tsx',
        },
    'src/features/security-settings/model/hooks/use-update-password-settings-mutation.ts':
        {
            action: 'password',
            refuses: 'requireOnline',
            at: 'src/features/security-settings/model/hooks/use-change-password-form.ts',
        },
    'src/features/two-factor/model/hooks/use-open-backup-codes.ts': {
        action: 'two-factor',
        refuses: 'requireOnline',
        at: 'src/features/two-factor/model/hooks/use-open-backup-codes.ts',
    },
    'src/features/two-factor/model/hooks/use-remove-trusted-device.ts': {
        action: 'two-factor',
        refuses: 'requireOnline',
        at: 'src/features/two-factor/model/hooks/use-remove-trusted-device.ts',
    },
    'src/features/two-factor/model/hooks/use-start-enrollment.ts': {
        action: 'two-factor',
        refuses: 'requireOnline',
        at: 'src/features/two-factor/model/hooks/use-start-enrollment.ts',
    },
    'src/features/two-factor/model/hooks/use-turn-off.ts': {
        action: 'two-factor',
        refuses: 'requireOnline',
        at: 'src/features/two-factor/model/hooks/use-turn-off.ts',
    },
    'src/features/two-factor/model/hooks/use-verify-code.ts': {
        action: 'two-factor',
        refuses: 'requireOnline',
        at: 'src/features/two-factor/model/hooks/use-verify-code.ts',
    },
    'src/features/notification-settings/model/hooks/use-update-notification-settings.ts':
        { action: 'notification settings', worksOffline: 'phone store' },
    'src/features/offline-data/model/hooks/use-clear-offline-data.ts': {
        action: 'clear saved pages',
        worksOffline: 'phone store',
    },
    'src/features/offline-data/model/hooks/use-keep-pages-for-offline.ts': {
        action: 'keep pages offline',
        worksOffline: 'phone store',
    },
    'src/features/search-history/model/hooks/use-search-history.ts': {
        action: 'search history',
        worksOffline: 'phone store',
    },
};

const QUERY_HOOKS = [
    'useQuery',
    'useInfiniteQuery',
    'useInfiniteEntityQuery',
    'useSuspenseQuery',
    'useQueries',
];
const GUARD_CALL: Record<Guard, string> = {
    requireOnline: 'requireOnline()',
    useOnlineAction: 'useOnlineAction(',
    'offline button': 'useIsOnline()',
};
const DAY_MS = 24 * 60 * 60 * 1000;

const persistsOff = (file: string) =>
    read(NOT_SAVED_VIA[file] ?? file).includes('persist: false');

describe('offline coverage: queries', () => {
    const found = Object.keys(callsByFile(QUERY_HOOKS));

    it('lists every file that reads a query', () => {
        const unlisted = found
            .filter(file => !(file in QUERIES))
            .map(file => `${file}: decide whether this query is saved offline`);
        expect(unlisted).toEqual([]);
        expect(Object.keys(QUERIES).filter(f => !found.includes(f))).toEqual(
            [],
        );
    });

    it('matches each verdict to the source', () => {
        const wrong = Object.entries(QUERIES)
            .filter(
                ([file, verdict]) =>
                    verdict.startsWith('not-saved') !== persistsOff(file),
            )
            .map(([file, verdict]) => `${file}: listed ${verdict}`);
        expect(wrong).toEqual([]);
    });

    it('never saves a query fed by mock data', () => {
        const saved = found.filter(
            file =>
                read(file).includes('@/shared/api/mock/') &&
                QUERIES[file] === 'saved',
        );
        expect(saved).toEqual([]);
    });
});

describe('offline coverage: actions', () => {
    const found = Object.keys(callsByFile(['useMutation']));

    it('lists every file that runs a mutation', () => {
        const unlisted = found
            .filter(file => !(file in MUTATIONS))
            .map(file => `${file}: decide whether this action refuses offline`);
        expect(unlisted).toEqual([]);
        expect(Object.keys(MUTATIONS).filter(f => !found.includes(f))).toEqual(
            [],
        );
    });

    it('guards each refusing action where it is pressed', () => {
        const unguarded = Object.entries(MUTATIONS).flatMap(([file, entry]) =>
            'refuses' in entry
                ? [entry.at]
                      .flat()
                      .filter(
                          at => !read(at).includes(GUARD_CALL[entry.refuses]),
                      )
                      .map(at => `${file}: ${at} lacks ${entry.refuses}`)
                : [],
        );
        expect(unguarded).toEqual([]);
    });

    it('refuses every action that needs a connection, with the one message', () => {
        const refused = new Set(
            Object.values(MUTATIONS).flatMap(entry =>
                'refuses' in entry ? [entry.action] : [],
            ),
        );
        expect(REFUSED_OFFLINE.filter(action => !refused.has(action))).toEqual(
            [],
        );
        expect(OFFLINE_ACTION_MESSAGE).toBe(
            "Needs a connection. Try again when you're back online.",
        );
        expect(NEEDS_CONNECTION_MESSAGE).toBe(OFFLINE_ACTION_MESSAGE);
    });
});

describe('offline rules', () => {
    afterEach(() => queryCacheStorage.removeItem(QUERY_CACHE_STORAGE_KEY));

    it('fails actions at once, keeps saved pages 7 days, busts on a new version', () => {
        const defaults = makeQueryClient().getDefaultOptions();
        expect(defaults.mutations?.networkMode).toBe('always');
        expect(
            appFiles.filter(file =>
                /networkMode: '(online|offlineFirst)'/.test(read(file)),
            ),
        ).toEqual([]);
        expect(QUERY_CACHE_MAX_AGE_MS).toBe(7 * DAY_MS);
        expect(defaults.queries?.gcTime).toBe(7 * DAY_MS);
        expect(queryPersistOptions.maxAge).toBe(7 * DAY_MS);
        expect(getCacheBuster()).toContain(installed.version);
        expect(queryPersistOptions.buster).toBe(getCacheBuster());
    });

    it('over the size cap drops whole queries, oldest public first, user data last', async () => {
        const page = 'x'.repeat(1_500_000);
        const client = createTestQueryClient();
        client.setQueryData(['prediction', 'profile', 'me'], page, {
            updatedAt: 1,
        });
        client.setQueryData(['event', 'detail', 'old'], page, {
            updatedAt: 2,
        });
        client.setQueryData(['event', 'detail', 'new'], page, {
            updatedAt: 3,
        });

        await persistQueryClientSave({
            queryClient: client,
            ...queryPersistOptions,
        });
        const raw =
            (await queryCacheStorage.getItem(QUERY_CACHE_STORAGE_KEY)) ?? '';
        const saved: { queryKey: string[]; state: { data: string } }[] =
            JSON.parse(raw).clientState.queries;

        expect(QUERY_CACHE_MAX_CHARS).toBe(4_000_000);
        expect(raw.length).toBeLessThanOrEqual(QUERY_CACHE_MAX_CHARS);
        expect(saved.map(query => query.queryKey.join('/'))).toEqual([
            'prediction/profile/me',
            'event/detail/new',
        ]);
        expect(saved.every(query => query.state.data === page)).toBe(true);
        client.clear();
    });

    it('drops the whole saved copy when the app version changes', async () => {
        const before = createTestQueryClient();
        before.setQueryData(['event', 'detail', 'ufc-300'], 'event');
        await persistQueryClientSave({
            queryClient: before,
            ...queryPersistOptions,
        });

        const after = createTestQueryClient();
        installed.version = '1.1.0';
        await persistQueryClientRestore({
            queryClient: after,
            ...queryPersistOptions,
            buster: getCacheBuster(),
        });

        expect(
            after.getQueryData(['event', 'detail', 'ufc-300']),
        ).toBeUndefined();
        expect(
            await queryCacheStorage.getItem(QUERY_CACHE_STORAGE_KEY),
        ).toBeNull();
        before.clear();
    });
});
