import { Button } from '@/shared/ui/button';

interface ShowEventsButtonProps {
    count: number | undefined;
    onPress: () => void;
}

function countLabel(count: number | undefined) {
    if (count === undefined) {
        return 'Show Events';
    }
    return `Show ${count} ${count === 1 ? 'Event' : 'Events'}`;
}

export function ShowEventsButton({ count, onPress }: ShowEventsButtonProps) {
    return (
        <Button size="cta" onPress={onPress}>
            {countLabel(count)}
        </Button>
    );
}
