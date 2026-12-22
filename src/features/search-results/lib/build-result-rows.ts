import { SEARCH_GROUPS } from '../config/search-groups';
import { GROUP_SIZE } from '../config/search-limits';
import type { SearchListRow } from '../types/search-list-row.type';
import type { SearchResult } from '../types/search-result.type';
import type { SearchKind, SearchScope } from '../types/search-scope.type';
import { withoutDuplicates } from './without-duplicates';

type ResultLists = Record<SearchKind, SearchResult[]>;

function toRow(result: SearchResult): SearchListRow {
    return { type: 'result', key: `${result.kind}-${result.id}`, result };
}

export function buildResultRows(
    scope: SearchScope,
    lists: ResultLists,
): SearchListRow[] {
    if (scope !== 'all') return withoutDuplicates(lists[scope]).map(toRow);

    return SEARCH_GROUPS.flatMap(({ kind, title }) => {
        const group = withoutDuplicates(lists[kind]).slice(0, GROUP_SIZE);
        if (group.length === 0) return [];
        return [
            { type: 'title' as const, key: `title-${kind}`, title },
            ...group.map(toRow),
        ];
    });
}
