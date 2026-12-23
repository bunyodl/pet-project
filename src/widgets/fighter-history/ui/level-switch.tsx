import { Tabs, TabsList, TabsTrigger } from '@/shared/ui/tabs';

import { HISTORY_LEVELS } from '../config/history-filters';
import { isHistoryLevel } from '../lib/is-history-level';
import type { HistoryLevel } from '../types/history.type';

interface LevelSwitchProps {
    value: HistoryLevel;
    onChange: (level: HistoryLevel) => void;
}

export function LevelSwitch({ value, onChange }: LevelSwitchProps) {
    return (
        <Tabs
            variant="segment"
            value={value}
            onValueChange={next => {
                if (isHistoryLevel(next)) {
                    onChange(next);
                }
            }}
            className="mb-3 px-4"
        >
            <TabsList>
                {HISTORY_LEVELS.map(item => (
                    <TabsTrigger key={item.value} value={item.value}>
                        {item.label}
                    </TabsTrigger>
                ))}
            </TabsList>
        </Tabs>
    );
}
