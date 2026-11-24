import { Link } from 'expo-router';
import { Pressable } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

import type { ExploreTile as Tile, TileTone } from '../lib/build-tiles';

const TONE: Record<TileTone, { box: string; text: string }> = {
    navy: { box: 'bg-navy', text: 'text-on-dark' },
    ink: { box: 'bg-ink', text: 'text-on-dark' },
    soft: { box: 'bg-primary-soft', text: 'text-ink' },
    surface: { box: 'bg-surface', text: 'text-ink' },
};

export function ExploreTile({ tile }: { tile: Tile }) {
    const tone = TONE[tile.tone];

    return (
        <Link href={tile.href} asChild>
            <Pressable
                role="link"
                aria-label={`${tile.label}, ${tile.sub}`}
                className={cn(
                    'greyball-border h-30 flex-1 justify-end gap-0.5 rounded-none p-4 active:opacity-80',
                    tone.box,
                )}
            >
                <Text className={cn('text-[17px] font-semibold', tone.text)}>
                    {tile.label}
                </Text>
                <Text
                    className={cn('text-caption opacity-80', tone.text)}
                    numberOfLines={1}
                >
                    {tile.sub}
                </Text>
            </Pressable>
        </Link>
    );
}
