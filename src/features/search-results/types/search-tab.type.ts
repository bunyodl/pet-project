import type { ArrayValues } from '@/shared/types/utility-types';

import type { SEARCH_TABS } from '../config/search-tabs';

export type TabValue = ArrayValues<typeof SEARCH_TABS>['value'];
