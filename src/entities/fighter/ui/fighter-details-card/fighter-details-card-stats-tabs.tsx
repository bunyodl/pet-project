import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/ui/tabs';

import type { StatsTab } from '../../types/fighter-stats-card.types';
import type { FightingRecordStatsResponse } from '../../types/fighting-record-details-response.type';
import { FighterStatsBarChart } from './fighter-stats-bar-chart';

interface FighterDetailsCardStatsTabsProps {
    activeTab: StatsTab;
    onTabChange: (tab: StatsTab) => void;
    stats: FightingRecordStatsResponse | null;
    totalWins: number;
    totalLosses: number;
}

const TRIGGER_CLASS =
    'data-[state=active]:border-b-secondary h-[30px] rounded-none border-0 border-b-[3px] border-transparent bg-transparent px-0 data-[state=active]:bg-transparent';
const TRIGGER_TEXT_CLASS =
    'text-tone-4 data-[state=active]:text-secondary text-sm font-semibold';

/**
 * Wins / Losses tabs with the method bars under each.
 */
export function FighterDetailsCardStatsTabs({
    activeTab,
    onTabChange,
    stats,
    totalWins,
    totalLosses,
}: FighterDetailsCardStatsTabsProps) {
    return (
        <Tabs
            value={activeTab}
            onValueChange={value => {
                onTabChange(value as StatsTab);
            }}
            className="w-full gap-4"
        >
            <TabsList className="border-line-1 h-[30px] w-full justify-start gap-4 rounded-none border-0 border-b bg-transparent p-0">
                <TabsTrigger
                    value="wins"
                    className={TRIGGER_CLASS}
                    textClassName={TRIGGER_TEXT_CLASS}
                >
                    Wins
                </TabsTrigger>
                <TabsTrigger
                    value="losses"
                    className={TRIGGER_CLASS}
                    textClassName={TRIGGER_TEXT_CLASS}
                >
                    Losses
                </TabsTrigger>
            </TabsList>

            {stats && (
                <>
                    <TabsContent value="wins" className="mt-4">
                        <FighterStatsBarChart
                            stats={stats.winStats}
                            total={totalWins}
                            type="wins"
                        />
                    </TabsContent>
                    <TabsContent value="losses" className="mt-4">
                        <FighterStatsBarChart
                            stats={stats.lossStats}
                            total={totalLosses}
                            type="losses"
                        />
                    </TabsContent>
                </>
            )}
        </Tabs>
    );
}
