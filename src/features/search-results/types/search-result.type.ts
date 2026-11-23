import type { Href } from 'expo-router';

type SearchResultBase = {
    id: number;
    slug: string;
    title: string;
    subtitle: string | null;
    link: Href;
};

export type FighterSearchResult = SearchResultBase & {
    kind: 'fighters';
    initials: string;
    imageUrl: string;
};

export type EventSearchResult = SearchResultBase & {
    kind: 'events';
    month: string;
    day: string;
};

export type OrganizationSearchResult = SearchResultBase & {
    kind: 'organizations';
    initials: string;
};

export type SearchResult =
    | FighterSearchResult
    | EventSearchResult
    | OrganizationSearchResult;
