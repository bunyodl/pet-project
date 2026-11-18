import type { GetFightersRequest } from '../api/contracts/get-fighters.contract';

export const fighterQueryKeys = {
    all: ['fighter'] as const,
    lists: () => [...fighterQueryKeys.all, 'list'] as const,
    list: (params: GetFightersRequest = {}) =>
        [...fighterQueryKeys.lists(), params] as const,
    search: (query: string) =>
        [...fighterQueryKeys.lists(), 'search', 'infinite', query] as const,
    details: () => [...fighterQueryKeys.all, 'detail'] as const,
    detail: (fighterSlug: string) =>
        [...fighterQueryKeys.details(), fighterSlug] as const,
} as const;
