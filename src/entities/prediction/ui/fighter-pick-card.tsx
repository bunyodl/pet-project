import { Pressable } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar';
import { Text } from '@/shared/ui/text';

import type { ScoringFighter } from '../types/scoring-fighter.type';

interface FighterPickCardProps {
    fighter: ScoringFighter;
    selected: boolean;
    onSelect: () => void;
}

export function FighterPickCard({ fighter, selected, onSelect }: FighterPickCardProps) {
    return (
        <Pressable
            role="radio"
            aria-checked={selected}
            aria-label={fighter.name}
            onPress={onSelect}
            className={cn(
                'bg-background border-border min-h-30 flex-1 items-center justify-center gap-2 rounded-lg border p-3 active:opacity-70',
                selected && 'border-primary bg-primary-wash border-2 p-[11px]',
            )}
        >
            <Avatar className="size-12">
                {fighter.imageUri ? <AvatarImage src={fighter.imageUri} alt="" /> : null}
                <AvatarFallback>{initialsFormatter(fighter.fullName)}</AvatarFallback>
            </Avatar>
            <Text className="text-body font-semibold" numberOfLines={1}>
                {fighter.name}
            </Text>
        </Pressable>
    );
}
