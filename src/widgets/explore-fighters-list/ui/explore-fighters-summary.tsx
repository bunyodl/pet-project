import { ChevronDown } from 'lucide-react-native';
import { Pressable, View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

type ExploreFightersSummaryProps = {
    summary: string | null;
    sortable: boolean;
    mostFollowed: boolean;
    onToggleSort: () => void;
};

export function ExploreFightersSummary({
    summary,
    sortable,
    mostFollowed,
    onToggleSort,
}: ExploreFightersSummaryProps) {
    return (
        <View className="flex-row items-center justify-between px-4 pt-4 pb-1">
            <Text className="text-caption text-text-muted">
                {summary ?? ''}
            </Text>
            {sortable ? (
                <Pressable
                    role="button"
                    aria-pressed={mostFollowed}
                    onPress={onToggleSort}
                    className="min-h-11 flex-row items-center gap-1 px-0.5 active:opacity-70"
                >
                    <Text
                        className={cn(
                            'text-caption font-semibold',
                            mostFollowed ? 'text-primary-text' : 'text-ink',
                        )}
                    >
                        Most followed
                    </Text>
                    <Icon
                        as={ChevronDown}
                        strokeWidth={2.2}
                        className={cn(
                            'size-3.5',
                            mostFollowed ? 'text-primary-text' : 'text-ink',
                        )}
                    />
                </Pressable>
            ) : null}
        </View>
    );
}
