import { Search } from 'lucide-react-native';
import { Pressable } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

type SearchFieldProps = {
    placeholder: string;
    onPress: () => void;
    className?: string;
};

function SearchField({ placeholder, onPress, className }: SearchFieldProps) {
    return (
        <Pressable
            role="button"
            aria-label={placeholder}
            onPress={onPress}
            className={cn(
                'bg-surface h-11.5 flex-row items-center gap-2.5 rounded-lg px-3.5 active:opacity-70',
                className,
            )}
        >
            <Icon
                as={Search}
                strokeWidth={2}
                className="text-text-muted size-5"
            />
            <Text
                numberOfLines={1}
                className="text-body text-text-muted flex-1"
            >
                {placeholder}
            </Text>
        </Pressable>
    );
}

export type { SearchFieldProps };
export { SearchField };
