import type { ArrayValues } from '@/shared/types/utility-types';

import type { SEARCH_GROUPS } from '../config/search-groups';
import type { SEARCH_SCOPES } from '../config/search-scopes';

export type SearchScope = ArrayValues<typeof SEARCH_SCOPES>['value'];
export type SearchKind = ArrayValues<typeof SEARCH_GROUPS>['kind'];
