import { View } from 'react-native';

import type { FighterSide } from '@/shared/api/mock/round-scoring/round-scoring';
import { cn } from '@/shared/lib/class-names/cn';
import { Badge } from '@/shared/ui/badge';
import { Tag } from '@/shared/ui/tag';

type SideTagsProps = {
    tags: readonly string[];
    side: FighterSide;
    dark?: boolean;
};

export function SideTags({ tags, side, dark = false }: SideTagsProps) {
    if (tags.length === 0) return null;

    return (
        <View
            className={cn(
                'flex-row flex-wrap gap-1',
                side === 'right' && 'justify-end',
            )}
        >
            {tags.map(tag =>
                side === 'left' && !dark ? (
                    <Tag key={tag} variant="blue" label={tag} />
                ) : (
                    <Badge
                        key={tag}
                        variant={dark ? 'default' : 'outline'}
                        className={cn('h-5.5', !dark && 'bg-surface')}
                    >
                        {tag}
                    </Badge>
                ),
            )}
        </View>
    );
}
