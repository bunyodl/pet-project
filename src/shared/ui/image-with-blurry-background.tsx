import { Image } from 'expo-image';
import { useState } from 'react';
import { View } from 'react-native';
import { withUniwind } from 'uniwind';

import { PlaceholderImage } from '@/shared/assets/svg/placeholder-image';
import { cn } from '@/shared/lib/class-names/cn';

const StyledImage = withUniwind(Image);

type ImageWithBlurryBackgroundProps = {
    src: string | null | undefined;
    alt: string;
    /** width / height of the container; the event poster ratio by default. */
    aspectRatio?: number;
    containerClassName?: string;
    className?: string;
    /** The image is unavailable: show the placeholder. */
    hasError?: boolean;
    priority?: boolean;
    onError?: () => void;
};

// Web's `brightness-110 saturate-125`. Only the style filter can do it; the
// 8px blur is web's `blur-sm`, done by expo-image's own `blurRadius`.
const BACK_FILTER = 'brightness(1.1) saturate(1.25)';

function CoverPlaceholder({ alt }: { alt: string }) {
    // Web's `object-cover` on the placeholder: the square art is scaled to
    // fill the box and cropped, which needs the box in numbers.
    const [box, setBox] = useState({ width: 0, height: 0 });

    return (
        <View
            className="absolute inset-0"
            onLayout={event => setBox(event.nativeEvent.layout)}
        >
            {box.width > 0 && (
                <PlaceholderImage
                    width={box.width}
                    height={box.height}
                    preserveAspectRatio="xMidYMid slice"
                    aria-label={alt}
                />
            )}
        </View>
    );
}

export function ImageWithBlurryBackground({
    src,
    alt,
    aspectRatio = 335 / 418,
    containerClassName,
    className,
    hasError,
    priority,
    onError,
}: ImageWithBlurryBackgroundProps) {
    const imagePriority = priority ? 'high' : undefined;

    return (
        <View
            className={cn(
                'relative overflow-hidden rounded-xl',
                containerClassName,
            )}
            style={{ aspectRatio }}
        >
            {!src || hasError ? (
                <CoverPlaceholder alt={alt} />
            ) : (
                <>
                    <StyledImage
                        source={{ uri: src }}
                        aria-hidden
                        pointerEvents="none"
                        contentFit="cover"
                        blurRadius={8}
                        priority={imagePriority}
                        style={{ filter: BACK_FILTER }}
                        className="absolute inset-0"
                    />
                    <StyledImage
                        source={{ uri: src }}
                        alt={alt}
                        contentFit="contain"
                        priority={imagePriority}
                        onError={onError}
                        className={cn('absolute inset-0', className)}
                    />
                </>
            )}
        </View>
    );
}
