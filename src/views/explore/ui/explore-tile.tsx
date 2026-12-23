import { Link } from 'expo-router';
import { Pressable } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

import { TILE_TONES } from '../config/explore-config';
import type { ExploreTile as Tile } from '../lib/build-tiles';

export function ExploreTile({ tile }: { tile: Tile }) {
    const tone = TILE_TONES[tile.tone];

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
                <Text className={cn('text-[17px] font-semibold', tone.text)}>{tile.label}</Text>
                <Text className={cn('text-caption opacity-80', tone.text)} numberOfLines={1}>
                    {tile.sub}
                </Text>
            </Pressable>
        </Link>
    );
}
