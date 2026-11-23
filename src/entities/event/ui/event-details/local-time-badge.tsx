import { Clock } from 'lucide-react-native';

import { Badge } from '@/shared/ui/badge';
import { Icon } from '@/shared/ui/icon';

export function LocalTimeBadge() {
    return (
        <Badge variant="info" className="self-center">
            <Icon as={Clock} />
            Your local time
        </Badge>
    );
}
