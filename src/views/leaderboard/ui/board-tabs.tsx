import type { LeaderboardBoard } from '@/shared/api/mock/season-leaderboard/leaderboard';
import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { Tabs, TabsList, TabsTrigger } from '@/shared/ui/tabs';

import {
    BOARD_FLAGS,
    BOARD_LABELS,
    TAB_HEIGHT_CLASS,
} from '../config/leaderboard-config';

type BoardTabsProps = {
    value: LeaderboardBoard;
    onValueChange: (board: LeaderboardBoard) => void;
};

const BOARDS = (Object.keys(BOARD_LABELS) as LeaderboardBoard[]).filter(board =>
    isFeatureEnabled(BOARD_FLAGS[board]),
);

export function BoardTabs({ value, onValueChange }: BoardTabsProps) {
    return (
        <Tabs
            className="mt-3"
            value={value}
            onValueChange={board => onValueChange(board as LeaderboardBoard)}
        >
            <TabsList aria-label="Leaderboard" className="px-4">
                {BOARDS.map(board => (
                    <TabsTrigger
                        key={board}
                        value={board}
                        className={TAB_HEIGHT_CLASS}
                    >
                        {BOARD_LABELS[board]}
                    </TabsTrigger>
                ))}
            </TabsList>
        </Tabs>
    );
}
