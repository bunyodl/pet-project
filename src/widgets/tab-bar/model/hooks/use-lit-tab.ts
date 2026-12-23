import { useState } from 'react';

import type { TabHref } from '@/widgets/tab-bar/config/tabs';
import { tabForPath } from '@/widgets/tab-bar/lib/tab-for-path';

export function useLitTab(currentPath: string): TabHref {
    const [litTab, setLitTab] = useState<TabHref>('/');
    const pathTab = tabForPath(currentPath);

    if (pathTab !== undefined && pathTab !== litTab) {
        setLitTab(pathTab);
    }
    return pathTab ?? litTab;
}
