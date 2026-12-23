import Check from 'lucide-react-native/icons/check';
import { View } from 'react-native';

import { Icon } from '@/shared/ui/icon';
import { Spinner } from '@/shared/ui/spinner';

import type { UsernameStatus } from '../model/hooks/use-username-availability';

export function UsernameStatusIcon({ status }: { status: UsernameStatus }) {
    return (
        <View className="size-11 items-center justify-center">
            {status === 'checking' ? (
                <Spinner className="text-text-muted size-5" />
            ) : (
                <Icon as={Check} className="text-win size-5" />
            )}
        </View>
    );
}
