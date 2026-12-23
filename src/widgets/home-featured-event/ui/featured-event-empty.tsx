import CalendarDays from 'lucide-react-native/icons/calendar-days';

import { EmptyState } from '@/shared/ui/empty-state';

export function FeaturedEventEmpty() {
    return (
        <EmptyState
            icon={CalendarDays}
            title="No Upcoming Events"
            message="New events appear here as organizations announce them."
        />
    );
}
