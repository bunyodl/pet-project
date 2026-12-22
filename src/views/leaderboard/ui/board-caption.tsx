import { View } from 'react-native';

import type { LeaderboardBoard } from '@/shared/api/mock/season-leaderboard/leaderboard';
import { StatusTag } from '@/shared/ui/status-tag';
import { Text } from '@/shared/ui/text';

import { formatCaption } from '../lib/format-caption';
import { formatSeasonEnd } from '../lib/format-season-end';

type BoardCaptionProps = {
    board: LeaderboardBoard;
    endsAt: string | null | undefined;
    now: number;
};

export function BoardCaption({ board, endsAt, now }: BoardCaptionProps) {
    return (
        <View className="min-h-9 flex-row items-center justify-between gap-3 px-4 pt-3">
            <Text className="text-caption text-text-muted shrink">
                {formatCaption(board, now)}
            </Text>
            {endsAt ? (
                <StatusTag
                    variant="upcoming"
                    label={formatSeasonEnd(endsAt, now)}
                />
            ) : null}
        </View>
    );
}
