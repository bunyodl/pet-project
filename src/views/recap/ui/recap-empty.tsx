import ListChecks from 'lucide-react-native/icons/list-checks';

import { Button } from '@/shared/ui/button';
import { EmptyState } from '@/shared/ui/empty-state';

export function RecapEmpty({ onOpenEvent }: { onOpenEvent: () => void }) {
    return (
        <EmptyState
            icon={ListChecks}
            title="No Picks on This Card"
            message="You did not pick any fights on this card, so there is nothing to recap."
        >
            <Button onPress={onOpenEvent}>View Event</Button>
        </EmptyState>
    );
}
