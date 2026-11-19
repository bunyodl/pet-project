import { useDebounce } from '@/shared/hooks/use-debounce';
import type { FloatingSelectOption } from '@/shared/ui/floating-label-select';

import type { ContactSubject } from '../schemas/contact-form.schema';
import { useInfiniteContactEvents } from './use-infinite-contact-events';
import { useInfiniteContactFighters } from './use-infinite-contact-fighters';
import { useInfiniteContactOrganizations } from './use-infinite-contact-organizations';

const INITIAL_PAGE_SIZE = 10;
const PAGE_SIZE = 10;

interface UseSubjectEntityOptionsParams {
    subject: ContactSubject;
    search: string;
}

interface UseSubjectEntityOptionsResult {
    options: FloatingSelectOption[];
    isLoading: boolean;
    hasNextPage: boolean;
    isFetchingNextPage: boolean;
    fetchNextPage: () => void;
}

export function useSubjectEntityOptions({
    subject,
    search,
}: UseSubjectEntityOptionsParams): UseSubjectEntityOptionsResult {
    const debouncedSearch = useDebounce(search, 500);

    const isAthletes = subject === 'athletes';
    const isOrganizations = subject === 'organizations';
    const isEvents = subject === 'events';

    const fightersQuery = useInfiniteContactFighters({
        searchQuery: debouncedSearch,
        enabled: isAthletes,
        initialPageSize: INITIAL_PAGE_SIZE,
        pageSize: PAGE_SIZE,
    });

    const organizationsQuery = useInfiniteContactOrganizations({
        searchQuery: debouncedSearch,
        enabled: isOrganizations,
        initialPageSize: INITIAL_PAGE_SIZE,
        pageSize: PAGE_SIZE,
    });

    const eventsQuery = useInfiniteContactEvents({
        searchQuery: debouncedSearch,
        enabled: isEvents,
        initialPageSize: INITIAL_PAGE_SIZE,
        pageSize: PAGE_SIZE,
    });

    const activeQuery = isAthletes
        ? fightersQuery
        : isOrganizations
          ? organizationsQuery
          : eventsQuery;

    return {
        options: activeQuery.options,
        isLoading: activeQuery.isLoading,
        hasNextPage: activeQuery.hasNextPage,
        isFetchingNextPage: activeQuery.isFetchingNextPage,
        fetchNextPage: activeQuery.fetchNextPage,
    };
}
