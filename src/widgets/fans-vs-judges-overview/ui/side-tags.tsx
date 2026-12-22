import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Badge } from '@/shared/ui/badge';
import { Tag } from '@/shared/ui/tag';

type SideTagsProps = {
    tags: readonly string[];
    tone: 'left' | 'right' | 'dark';
};

export function SideTags({ tags, tone }: SideTagsProps) {
    if (tags.length === 0) return null;

    return (
        <View
            className={cn(
                'flex-row flex-wrap gap-1',
                tone === 'right' && 'justify-end',
            )}
        >
            {tags.map(tag =>
                tone === 'left' ? (
                    <Tag key={tag} variant="blue" label={tag} />
                ) : (
                    <Badge
                        key={tag}
                        variant={tone === 'dark' ? 'default' : 'outline'}
                        className={cn(
                            'h-5.5',
                            tone === 'right' && 'bg-surface',
                        )}
                    >
                        {tag}
                    </Badge>
                ),
            )}
        </View>
    );
}
