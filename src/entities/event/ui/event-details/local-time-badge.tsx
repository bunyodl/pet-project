import { Clock } from 'lucide-react-native';

import { Badge } from '@/shared/ui/badge';
import { Icon } from '@/shared/ui/icon';

export function LocalTimeBadge() {
    return (
        // Centred in the date row as the web's `w-fit` badge is; the kit
        // badge's `self-start` would pin it to the row's top.
        <Badge variant="info" className="self-center">
            <Icon as={Clock} />
            Your local time
        </Badge>
    );
}
