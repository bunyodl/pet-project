import { Image as ExpoImage } from 'expo-image';
import { type ReactNode, useState } from 'react';
import { View } from 'react-native';
import { withUniwind } from 'uniwind';

import { cn } from '@/shared/lib/class-names/cn';
import { getValidImageSrc } from '@/shared/lib/images/get-valid-image-src';
import { Text } from '@/shared/ui/text';

const StyledImage = withUniwind(ExpoImage);

type EventPosterSize = 'hero' | 'card' | 'next' | 'thumb' | 'tile';

const POSTER_FILL = 'bg-[oklch(0.26_0.11_268)]';
const THUMB_CORNER =
    'rounded-tl-[10px] rounded-tr-[4px] rounded-br-[10px] rounded-bl-[4px]';
const GREYBALL_CORNER = 'rounded-none greyball-border';

const SIZES: Record<
    EventPosterSize,
    { box: string; corner: string; padding: string; mark: string }
> = {
    hero: {
        box: 'h-75 w-full',
        corner: GREYBALL_CORNER,
        padding: 'px-4 py-6',
        mark: 'text-on-dark/20 text-[56px] leading-[0.95] tracking-[-1.5px]',
    },
    card: {
        box: 'h-49 w-full',
        corner: GREYBALL_CORNER,
        padding: 'p-5',
        mark: 'text-on-dark/22 text-[44px] leading-none tracking-[-1px]',
    },
    next: {
        box: 'h-30 w-full',
        corner: GREYBALL_CORNER,
        padding: 'p-4',
        mark: 'text-on-dark/22 text-[34px] leading-none',
    },
    thumb: {
        box: 'h-21 w-16',
        corner: THUMB_CORNER,
        padding: 'p-2',
        mark: 'text-on-dark/35 text-[11px] leading-[1.1]',
    },
    tile: {
        box: 'size-12',
        corner: GREYBALL_CORNER,
        padding: 'p-1.5',
        mark: 'text-on-dark/35 text-[8px] leading-[1.1]',
    },
};

type EventPosterProps = {
    imageUri?: string | null;
    title: string;
    size: EventPosterSize;
    labelled?: boolean;
    className?: string;
    children?: ReactNode;
};

function EventPoster({
    imageUri,
    title,
    size,
    labelled = false,
    className,
    children,
}: EventPosterProps) {
    const [failedSrc, setFailedSrc] = useState<string | null>(null);
    const src = getValidImageSrc(imageUri);
    const showImage = src !== null && src !== failedSrc;
    const { box, corner, padding, mark } = SIZES[size];

    return (
        <View
            role={labelled ? 'img' : undefined}
            aria-label={labelled ? title : undefined}
            className={cn(
                'relative shrink-0 overflow-hidden',
                POSTER_FILL,
                box,
                corner,
                className,
            )}
        >
            <View aria-hidden={!labelled} className="absolute inset-0">
                {showImage ? (
                    <StyledImage
                        source={{ uri: src }}
                        contentFit="cover"
                        onError={() => setFailedSrc(src)}
                        className="size-full"
                    />
                ) : (
                    <View className={cn('size-full justify-end', padding)}>
                        <Text
                            numberOfLines={2}
                            className={cn('font-display uppercase', mark)}
                        >
                            {title}
                        </Text>
                    </View>
                )}
            </View>
            {children ? (
                <>
                    {showImage ? (
                        <View
                            aria-hidden
                            className="from-navy absolute inset-x-0 top-0 h-1/2 bg-linear-to-b to-transparent opacity-80"
                        />
                    ) : null}
                    <View
                        pointerEvents="box-none"
                        className="absolute inset-0 items-start p-4"
                    >
                        {children}
                    </View>
                </>
            ) : null}
        </View>
    );
}

export type { EventPosterProps, EventPosterSize };
export { EventPoster };
