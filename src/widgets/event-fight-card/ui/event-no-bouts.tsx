import Swords from 'lucide-react-native/icons/swords';

import { EmptyState } from '@/shared/ui/empty-state';

export function EventNoBouts({ cancelled }: { cancelled: boolean }) {
    return (
        <EmptyState
            icon={Swords}
            title="No Bouts Yet"
            message={
                cancelled
                    ? 'This event was cancelled before any bouts were listed.'
                    : 'The fight card appears here once the bouts are announced.'
            }
            className="pt-14"
        />
    );
}
