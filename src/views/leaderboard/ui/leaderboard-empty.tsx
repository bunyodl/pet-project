import Trophy from 'lucide-react-native/icons/trophy';

import { EmptyState } from '@/shared/ui/empty-state';

export function LeaderboardEmpty() {
    return (
        <EmptyState
            icon={Trophy}
            title="No Rankings Yet"
            message="Make a few picks to get on the board."
            className="pt-12"
        />
    );
}
