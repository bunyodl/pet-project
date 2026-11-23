import type { SearchResult } from './search-result.type';

export type SearchListRow =
    | { type: 'title'; key: string; title: string }
    | { type: 'result'; key: string; result: SearchResult };
