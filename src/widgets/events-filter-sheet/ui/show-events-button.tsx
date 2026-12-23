import { Button } from '@/shared/ui/button';

import { getShowEventsLabel } from '../lib/get-show-events-label';

interface ShowEventsButtonProps {
    count: number | undefined;
    onPress: () => void;
}

export function ShowEventsButton({ count, onPress }: ShowEventsButtonProps) {
    return (
        <Button size="cta" onPress={onPress}>
            {getShowEventsLabel(count)}
        </Button>
    );
}
