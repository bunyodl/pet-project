import { Clock, X } from 'lucide-react-native';
import { Pressable, View } from 'react-native';

import { Button } from '@/shared/ui/button';
import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

type RecentSearchesProps = {
    recents: string[];
    onPick: (search: string) => void;
    onRemove: (search: string) => void;
    onClear: () => void;
};

export function RecentSearches({
    recents,
    onPick,
    onRemove,
    onClear,
}: RecentSearchesProps) {
    if (recents.length === 0) return null;

    return (
        <View className="px-4 pt-6">
            <View className="min-h-11 flex-row items-center justify-between">
                <Text role="heading" className="text-card-title font-semibold">
                    Recent Searches
                </Text>
                <Button
                    variant="link"
                    size="sm"
                    className="px-0"
                    textClassName="text-body-sm"
                    onPress={onClear}
                >
                    Clear All
                </Button>
            </View>
            {recents.map(recent => (
                <View
                    key={recent}
                    className="border-divider min-h-13 flex-row items-stretch gap-3.5 border-b"
                >
                    <Pressable
                        role="button"
                        aria-label={`Search ${recent}`}
                        onPress={() => onPick(recent)}
                        className="flex-1 flex-row items-center gap-3.5 active:opacity-70"
                    >
                        <Icon
                            as={Clock}
                            className="text-text-muted size-[18px]"
                        />
                        <Text numberOfLines={1} className="text-body flex-1">
                            {recent}
                        </Text>
                    </Pressable>
                    <Pressable
                        role="button"
                        aria-label={`Remove ${recent}`}
                        onPress={() => onRemove(recent)}
                        className="size-11 items-center justify-center self-center active:opacity-70"
                    >
                        <Icon as={X} className="text-text-muted size-4" />
                    </Pressable>
                </View>
            ))}
        </View>
    );
}
