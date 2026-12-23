import { Tabs, TabsList, TabsTrigger } from '@/shared/ui/tabs';

import { SHARE_FORMATS } from '../config/share-card-copy';
import type { ShareFormat } from '../types/share-format.type';

interface FormatTabsProps {
    value: ShareFormat;
    onChange: (format: ShareFormat) => void;
}

export function FormatTabs({ value, onChange }: FormatTabsProps) {
    return (
        <Tabs
            variant="segment"
            value={value}
            onValueChange={next => {
                const format = SHARE_FORMATS.find(item => item.value === next);
                if (format) {
                    onChange(format.value);
                }
            }}
        >
            <TabsList aria-label="Image format">
                {SHARE_FORMATS.map(item => (
                    <TabsTrigger key={item.value} value={item.value}>
                        {item.label}
                    </TabsTrigger>
                ))}
            </TabsList>
        </Tabs>
    );
}
