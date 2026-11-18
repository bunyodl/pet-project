import { Flame } from 'lucide-react-native';

import { Badge } from '@/shared/ui/badge';
import { Icon } from '@/shared/ui/icon';

interface ProfileWinStreakBadgeProps {
    count: number;
}

export function ProfileWinStreakBadge({ count }: ProfileWinStreakBadgeProps) {
    return (
        <Badge
            variant="outline"
            className="self-center"
            aria-label={`${count} win streak`}
        >
            <Icon as={Flame} className="size-3" />
            {`${count} win streak`}
        </Badge>
    );
}
