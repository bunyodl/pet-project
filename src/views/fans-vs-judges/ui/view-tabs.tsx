import type { FansVsJudgesView } from '@/shared/config/routes';
import { Tabs, TabsList, TabsTrigger } from '@/shared/ui/tabs';

import { FANS_VS_JUDGES_VIEWS } from '../config/fans-vs-judges-views';
import { isFansVsJudgesView } from '../lib/is-fans-vs-judges-view';

interface ViewTabsProps {
    value: FansVsJudgesView;
    onChange: (view: FansVsJudgesView) => void;
}

export function ViewTabs({ value, onChange }: ViewTabsProps) {
    return (
        <Tabs
            variant="segment"
            value={value}
            onValueChange={next => {
                if (isFansVsJudgesView(next)) {
                    onChange(next);
                }
            }}
            className="mt-4"
        >
            <TabsList aria-label="Views">
                {FANS_VS_JUDGES_VIEWS.map(item => (
                    <TabsTrigger key={item.value} value={item.value}>
                        {item.label}
                    </TabsTrigger>
                ))}
            </TabsList>
        </Tabs>
    );
}
