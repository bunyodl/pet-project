/*
 * Preview only: fills the query cache with a fake signed-in user, then opens
 * `to`, so the browser preview can capture signed-in screens. The browser
 * cannot hold the app session (the cookie is sent by hand), so nothing here
 * signs in, stores a cookie or sends a request. No session module function is
 * called: a 401 in the preview finds no cookie to end and keeps the seed.
 */
import {
    type QueryClient,
    useIsRestoring,
    useQueryClient,
} from '@tanstack/react-query';
import { type Href, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect } from 'react';
import { View } from 'react-native';

import type { components, operations } from '@/shared/api/generated/api.prod';
import type { UserDetails } from '@/shared/lib/session/auth-types';
import { markPreviewSession } from '@/shared/lib/session/preview-session';
import { getSafeRedirectPath } from '@/shared/lib/urls/get-safe-redirect-path';
import { userQueryKeys } from '@/shared/lib/user-query-keys';

type Accounts =
    operations['listUserAccounts']['responses'][200]['content']['application/json'];
type PredictionProfile =
    components['schemas']['GetUserPredictionProfileResponseDTO'];
type Param = string | string[] | undefined;

const SELF = '/dev/preview-session';
// The prediction entity does not exist yet, and a route may not import an
// entity's inner files; the entity's own test pins this same literal.
const PREDICTION_PROFILE_KEY = ['prediction', 'profile', 'me'];
const AVATAR_URL = 'https://greyball-files.s3.amazonaws.com/preview/avatar.png';
const DATE = '2026-01-01T00:00:00.000Z';
// Seeded data is dated a day ahead, so a screen's own staleTime counts from
// then and nothing refetches during capture: a refetch without a cookie
// would answer "signed out" and replace the fake user.
const FRESH_FOR_MS = 24 * 60 * 60 * 1000;

const first = (value: Param) => (Array.isArray(value) ? value[0] : value);

function targetPath(to: Param): string {
    const path = getSafeRedirectPath(first(to) ?? null);
    return path.startsWith(SELF) ? '/' : path;
}

function seed(queryClient: QueryClient, params: Record<string, Param>): void {
    const streak = Number.parseInt(first(params.streak) ?? '', 10) || 0;
    const user: UserDetails = {
        id: '42',
        name: 'Ace Fan',
        username: 'ace_fan',
        email: 'ace@example.com',
        image: first(params.avatar) === '1' ? AVATAR_URL : null,
        emailVerified: false,
        role: 'user',
        banned: false,
        createdAt: DATE,
        updatedAt: DATE,
    };
    const accounts: Accounts = [
        {
            id: '42',
            providerId: first(params.google) === '1' ? 'google' : 'credential',
            accountId: '42',
            userId: '42',
            scopes: [],
            createdAt: DATE,
            updatedAt: DATE,
        },
    ];
    const profile: PredictionProfile = {
        profile: {
            totalXp: 190,
            level: 3,
            tier: 'Beginner',
            xpForCurrentLevel: 100,
            xpForNextLevel: 225,
            levelProgress: 0.6,
            wins: 15,
            losses: 11,
            accuracy: 57.69,
            currentWinStreak: Math.max(streak, 0),
            bestWinStreak: 4,
        },
        user: {
            id: 42,
            username: 'ace_fan',
            email: 'ace@example.com',
            role: 'user',
            profilePictureUrl: null,
        },
    };
    const entries: Array<[readonly unknown[], unknown]> = [
        [userQueryKeys.me(), user],
        [userQueryKeys.accounts(), accounts],
        [PREDICTION_PROFILE_KEY, profile],
    ];
    const updatedAt = Date.now() + FRESH_FOR_MS;
    for (const [queryKey, data] of entries) {
        // Before the data: a new cache entry takes its meta from the defaults.
        queryClient.setQueryDefaults(queryKey, { meta: { persist: false } });
        queryClient.setQueryData(queryKey, data, { updatedAt });
    }
}

export default function PreviewSession() {
    const params = useLocalSearchParams();
    const queryClient = useQueryClient();
    const isRestoring = useIsRestoring();
    const router = useRouter();
    const { to, streak, google, avatar } = params;

    useEffect(() => {
        // The saved cache restores first, so it cannot land over the seed.
        if (isRestoring) return;
        // Before the seed: the start-up cleanup skips a marked preview.
        markPreviewSession();
        seed(queryClient, { streak, google, avatar });
        router.replace(targetPath(to) as Href);
    }, [isRestoring, queryClient, router, to, streak, google, avatar]);

    // Blank on purpose: an early screenshot must not show this tool.
    return <View className="bg-background flex-1" />;
}
