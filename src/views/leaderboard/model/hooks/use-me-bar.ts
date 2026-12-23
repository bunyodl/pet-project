import { useRouter } from 'expo-router';
import { type ComponentRef, useRef } from 'react';
import type { View } from 'react-native';

import { useAuthGate } from '@/widgets/auth-gate-sheet';
import type { MeBarContent } from '@/widgets/leaderboard-me-bar';

import { usePredictionSettings } from '@/features/prediction-settings';

import { useGetCurrentUser } from '@/entities/user';

import type {
    LeaderboardBoard,
    LeaderboardStanding,
} from '@/shared/api/mock/season-leaderboard/leaderboard';
import { routes } from '@/shared/config/routes';
import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';

import { buildRankedBar } from '../../lib/build-ranked-bar';

interface MeBar {
    content: MeBarContent | null;
    onPress?: () => void;
}

export function useMeBar(
    board: LeaderboardBoard,
    standing: LeaderboardStanding | null | undefined,
) {
    const router = useRouter();
    const { data: user } = useGetCurrentUser();
    const { settings } = usePredictionSettings();
    const { guard, sheetProps } = useAuthGate();
    const openerRef = useRef<ComponentRef<typeof View>>(null);

    const openMyPredictions = () => router.push(routes.predictions);
    let bar: MeBar = { content: null };

    if (user === null) {
        bar = {
            content: { title: 'Sign in to see your rank' },
            onPress: () => guard({ kind: 'predict' }, openMyPredictions, openerRef),
        };
    } else if (user && !settings.showOnLeaderboards) {
        bar = { content: { title: "You're hidden from leaderboards" } };
    } else if (user && standing) {
        bar = {
            content: buildRankedBar(board, standing, user.name),
            onPress: openMyPredictions,
        };
    } else if (user && standing === null) {
        bar = {
            content: {
                title: `You · ${user.name}`,
                initials: initialsFormatter(user.name),
                detail: 'Make a few picks to get on the board.',
            },
            onPress: openMyPredictions,
        };
    }

    return { ...bar, sheetProps, openerRef };
}
