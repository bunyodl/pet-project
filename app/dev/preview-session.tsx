import { type QueryClient, useIsRestoring, useQuery, useQueryClient } from '@tanstack/react-query';
import { type Href, Redirect, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';

import type { components, operations } from '@/shared/api/generated/api.prod';
import type { UserDetails } from '@/shared/lib/session/auth-types';
import { markPreviewSession } from '@/shared/lib/session/preview-session';
import { getSafeRedirectPath } from '@/shared/lib/urls/get-safe-redirect-path';
import { userQueryKeys } from '@/shared/lib/user-query-keys';

type Accounts = operations['listUserAccounts']['responses'][200]['content']['application/json'];
type PredictionProfile = components['schemas']['GetUserPredictionProfileResponseDTO'];
type Param = string | string[] | undefined;

const SELF = '/dev/preview-session';
const PREDICTION_PROFILE_KEY = ['prediction', 'profile', 'me'];
const AVATAR_URL = 'https://greyball-files.s3.amazonaws.com/preview/avatar.png';
const DATE = '2026-01-01T00:00:00.000Z';
const ONE_DAY_AHEAD_MS = 24 * 60 * 60 * 1000;

const first = (value: Param) => (Array.isArray(value) ? value[0] : value);

function targetPath(to: Param): string {
    const path = getSafeRedirectPath(first(to) ?? null);
    return path.startsWith(SELF) ? '/' : path;
}

function buildUser(params: Record<string, Param>): UserDetails {
    return {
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
}

function buildAccounts(params: Record<string, Param>): Accounts {
    return [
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
}

function buildProfile(params: Record<string, Param>): PredictionProfile {
    const streak = Number.parseInt(first(params.streak) ?? '', 10) || 0;
    return {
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
}

async function cancelGuestFetchesOfHomeBelow(
    queryClient: QueryClient,
    queryKeys: Array<readonly unknown[]>,
): Promise<void> {
    await Promise.all(
        queryKeys.map(queryKey => queryClient.cancelQueries({ queryKey, exact: true })),
    );
}

async function seed(queryClient: QueryClient, params: Record<string, Param>): Promise<void> {
    const entries: Array<[readonly unknown[], unknown]> = [
        [userQueryKeys.me(), buildUser(params)],
        [userQueryKeys.accounts(), buildAccounts(params)],
        [PREDICTION_PROFILE_KEY, buildProfile(params)],
    ];
    await cancelGuestFetchesOfHomeBelow(
        queryClient,
        entries.map(([queryKey]) => queryKey),
    );
    const updatedAt = Date.now() + ONE_DAY_AHEAD_MS;
    for (const [queryKey, data] of entries) {
        queryClient.setQueryDefaults(queryKey, { meta: { persist: false } });
        queryClient.setQueryData(queryKey, data, { updatedAt });
    }
}

export default function PreviewSession() {
    const params = useLocalSearchParams();
    const queryClient = useQueryClient();
    const isRestoring = useIsRestoring();
    const { to, streak, google, avatar } = params;
    const seeded = useQuery({
        queryKey: ['dev', 'preview-session', streak, google, avatar],
        queryFn: async () => {
            markPreviewSession();
            await seed(queryClient, { streak, google, avatar });
            return true;
        },
        enabled: !isRestoring,
        gcTime: 0,
        retry: false,
        networkMode: 'always',
        meta: { persist: false },
    });

    if (seeded.isSuccess) {
        return <Redirect href={targetPath(to) as Href} />;
    }
    return <View className="bg-background flex-1" />;
}
