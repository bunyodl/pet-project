import { Check } from 'lucide-react-native';
import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Icon } from '@/shared/ui/icon';

export function SelectCheck({ on }: { on: boolean }) {
    return (
        <View
            aria-hidden
            className={cn(
                'size-6.5 shrink-0 items-center justify-center rounded-full',
                on ? 'bg-primary' : 'border-control-off border-2',
            )}
        >
            {on ? (
                <Icon
                    as={Check}
                    strokeWidth={3}
                    className="text-on-dark size-4"
                />
            ) : null}
        </View>
    );
}
