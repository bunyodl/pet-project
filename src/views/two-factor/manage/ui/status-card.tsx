import Shield from 'lucide-react-native/icons/shield';
import { View } from 'react-native';

import { formatDay } from '@/views/two-factor/manage/lib/format-day';

import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

interface StatusCardProps {
    enrolledAt: string;
}

export function StatusCard({ enrolledAt }: StatusCardProps) {
    return (
        <View className="bg-win-bg flex-row items-center gap-3 rounded-xl p-4">
            <Icon as={Shield} className="text-win size-[26px]" />
            <View className="gap-0.5">
                <Text className="text-win text-body-lg font-bold">On</Text>
                <Text className="text-caption text-text-secondary">
                    {`Since ${formatDay(enrolledAt, true)} · authenticator app`}
                </Text>
            </View>
        </View>
    );
}
