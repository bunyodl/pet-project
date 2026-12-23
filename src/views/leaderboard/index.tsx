import { useState } from 'react';
import { RefreshControl, View } from 'react-native';

import { AuthGateSheet } from '@/widgets/auth-gate-sheet';
import { LeaderboardMeBar } from '@/widgets/leaderboard-me-bar';
import { RankingsHeader } from '@/widgets/rankings-header';

import type { LeaderboardBoard } from '@/shared/api/mock/season-leaderboard/leaderboard';
import { useNow } from '@/shared/hooks/use-now';
import { usePullToRefresh } from '@/shared/hooks/use-pull-to-refresh';
import { ScreenEnter } from '@/shared/ui/screen-enter';

import { CLOCK_STEP_MS } from './config/leaderboard-config';
import { useLeaderboard } from './model/hooks/use-leaderboard';
import { useMeBar } from './model/hooks/use-me-bar';
import { BoardCaption } from './ui/board-caption';
import { BoardTabs } from './ui/board-tabs';
import { LeaderboardContent } from './ui/leaderboard-content';
import { LeaderboardError } from './ui/leaderboard-error';
import { LeaderboardSkeleton } from './ui/leaderboard-skeleton';

export function LeaderboardView() {
    const [board, setBoard] = useState<LeaderboardBoard>('season');
    const now = useNow(CLOCK_STEP_MS);
    const query = useLeaderboard(board);
    const { refreshing, onRefresh } = usePullToRefresh(query.refetch);
    const meBar = useMeBar(board, query.data?.standing);
    const fallback = query.isError ? (
        <LeaderboardError onRetry={query.refetch} />
    ) : (
        <LeaderboardSkeleton />
    );

    return (
        <ScreenEnter>
            <RankingsHeader active="fans" />
            <BoardTabs value={board} onValueChange={setBoard} />
            <BoardCaption board={board} endsAt={query.data?.endsAt} now={now} />
            <View className="flex-1">
                {query.data ? (
                    <LeaderboardContent
                        leaderboard={query.data}
                        refreshControl={
                            <RefreshControl
                                refreshing={refreshing}
                                onRefresh={onRefresh}
                                tintColorClassName="accent-primary"
                                colorsClassName="accent-primary"
                            />
                        }
                    />
                ) : (
                    fallback
                )}
            </View>
            {meBar.content ? (
                <LeaderboardMeBar
                    ref={meBar.openerRef}
                    content={meBar.content}
                    onPress={meBar.onPress}
                />
            ) : null}
            <AuthGateSheet {...meBar.sheetProps} />
        </ScreenEnter>
    );
}
