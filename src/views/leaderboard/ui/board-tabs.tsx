import type { LeaderboardBoard } from '@/shared/api/mock/season-leaderboard/leaderboard';
import { Tabs, TabsList, TabsTrigger } from '@/shared/ui/tabs';

import { BOARD_LABELS, BOARDS, TAB_HEIGHT_CLASS } from '../config/leaderboard-config';

interface BoardTabsProps {
    value: LeaderboardBoard;
    onValueChange: (board: LeaderboardBoard) => void;
}

export function BoardTabs({ value, onValueChange }: BoardTabsProps) {
    return (
        <Tabs
            className="mt-3"
            value={value}
            onValueChange={board => onValueChange(board as LeaderboardBoard)}
        >
            <TabsList aria-label="Leaderboard" className="px-4">
                {BOARDS.map(board => (
                    <TabsTrigger key={board} value={board} className={TAB_HEIGHT_CLASS}>
                        {BOARD_LABELS[board]}
                    </TabsTrigger>
                ))}
            </TabsList>
        </Tabs>
    );
}
