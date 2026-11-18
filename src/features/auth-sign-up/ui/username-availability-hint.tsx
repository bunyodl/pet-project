import { View } from 'react-native';

import { Text } from '@/shared/ui/text';

import type { UsernameAvailability } from '../model/hooks/use-username-availability';

const HINTS = {
    checking: { text: 'Checking availability...', className: 'text-dust' },
    available: { text: 'Username is available', className: 'text-success' },
    taken: {
        text: 'This username is already taken',
        className: 'text-destructive',
    },
} as const;

export function UsernameAvailabilityHint({
    status,
}: {
    status: UsernameAvailability;
}) {
    if (status === 'idle') return null;
    const hint = HINTS[status];

    return (
        <View accessibilityLiveRegion="polite">
            <Text className={`px-6 text-sm leading-[20px] ${hint.className}`}>
                {hint.text}
            </Text>
        </View>
    );
}
