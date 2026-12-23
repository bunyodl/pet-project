import ZoomOut from 'lucide-react-native/icons/zoom-out';

import { EmptyState } from '@/shared/ui/empty-state';

export function SearchNoMatches({ query }: { query: string }) {
    return (
        <EmptyState
            icon={ZoomOut}
            title={`No Matches for “${query}”`}
            message="Check the spelling or try a fighter’s last name, an event number or a city."
            className="gap-3 px-8 pt-20"
        />
    );
}
