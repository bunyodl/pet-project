import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';

import {
    WRAPPED_SHARE_BACKGROUNDS,
    WRAPPED_SHARE_CARD_SIZE,
    WRAPPED_SHARE_COPY,
    WRAPPED_SHARE_PREVIEW_WIDTH,
} from '../config/wrapped-share';
import { shareCardContent } from '../lib/share-card-content';
import type { WrappedShareOptions } from '../types/wrapped-share.type';
import type { WrappedStory } from '../types/wrapped-story.type';
import { WrappedShareCard } from './wrapped-share-card';

const SCALE = WRAPPED_SHARE_PREVIEW_WIDTH / WRAPPED_SHARE_CARD_SIZE.width;

type WrappedSharePreviewProps = {
    story: WrappedStory;
    options: WrappedShareOptions;
};

export function WrappedSharePreview({
    story,
    options,
}: WrappedSharePreviewProps) {
    const { title, name } = shareCardContent(story, options);
    const background = WRAPPED_SHARE_BACKGROUNDS.find(
        entry => entry.id === options.background,
    );

    return (
        <View
            role="img"
            aria-label={WRAPPED_SHARE_COPY.preview(title, name)}
            className="h-50 w-28 shrink-0 rounded-lg shadow-lg"
        >
            <View
                aria-hidden
                importantForAccessibility="no-hide-descendants"
                className={cn(
                    'size-full overflow-hidden rounded-lg',
                    background?.className,
                )}
            >
                <View
                    style={{
                        ...WRAPPED_SHARE_CARD_SIZE,
                        transform: [{ scale: SCALE }],
                        transformOrigin: 'top left',
                    }}
                >
                    <WrappedShareCard story={story} options={options} />
                </View>
            </View>
        </View>
    );
}
