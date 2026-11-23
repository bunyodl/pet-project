import { Pressable, View } from 'react-native';

import type { PersonalizeOption } from '@/shared/api/mock/personalize/personalize';
import { cn } from '@/shared/lib/class-names/cn';
import { Avatar, AvatarFallback } from '@/shared/ui/avatar';
import { Text } from '@/shared/ui/text';

type FighterTileProps = {
    fighter: PersonalizeOption;
    on: boolean;
    onToggle: () => void;
};

export function FighterTile({ fighter, on, onToggle }: FighterTileProps) {
    return (
        <Pressable
            role="checkbox"
            aria-checked={on}
            aria-label={fighter.name}
            onPress={onToggle}
            className="min-w-0 flex-1 items-center gap-1.5 active:opacity-70"
        >
            <View className={cn('rounded-full', on && 'shadow-selected')}>
                <Avatar className="size-17">
                    <AvatarFallback textClassName="text-[18px]">
                        {fighter.initials}
                    </AvatarFallback>
                </Avatar>
            </View>
            <Text className="text-micro text-center leading-[1.3] font-medium">
                {fighter.name}
            </Text>
        </Pressable>
    );
}
