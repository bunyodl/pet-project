import { ChevronRight } from 'lucide-react-native';
import { Pressable, View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

import { ANY_REGION } from '../config/filter-sheet-config';

type LocationRowProps = { regionName: string | null; onPress: () => void };

export function LocationRow({ regionName, onPress }: LocationRowProps) {
    return (
        <View className="gap-2.5">
            <Text className="text-body-sm font-semibold">Location</Text>
            <Pressable
                role="button"
                aria-label={`Location, ${regionName ?? ANY_REGION}`}
                onPress={onPress}
                className="border-border h-12 flex-row items-center justify-between rounded-lg border px-3.5 active:opacity-70"
            >
                <Text
                    className={cn(
                        'text-body',
                        regionName === null && 'text-text-muted',
                    )}
                >
                    {regionName ?? ANY_REGION}
                </Text>
                <Icon as={ChevronRight} className="text-text-muted size-5" />
            </Pressable>
        </View>
    );
}
