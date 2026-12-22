import { cva, type VariantProps } from 'class-variance-authority';
import { Image as ExpoImage } from 'expo-image';
import * as React from 'react';
import { View } from 'react-native';
import { withUniwind } from 'uniwind';

import { cn } from '@/shared/lib/class-names/cn';
import { wrapTextChildren } from '@/shared/ui/text';

type Status = 'idle' | 'loading' | 'loaded' | 'error';
type Size = 'sm' | 'md' | 'lg';

// The root knows if the image loaded, and the fallback shows until it did
// (also when there is no image, or it failed).
const AvatarContext = React.createContext<(status: Status) => void>(() => {});
const AvatarStatusContext = React.createContext<Status>('idle');
const AvatarSizeContext = React.createContext<Size>('md');

const StyledImage = withUniwind(ExpoImage);

const avatarVariants = cva('relative shrink-0 overflow-hidden rounded-full', {
    variants: {
        size: { sm: 'size-8.5', md: 'size-13', lg: 'size-16' },
    },
    defaultVariants: { size: 'md' },
});

const FALLBACK_TEXT: Record<Size, string> = {
    sm: 'text-[13px] leading-none',
    md: 'text-[17px] leading-none',
    lg: 'text-[20px] leading-none',
};

function Avatar({
    className,
    size,
    ...props
}: React.ComponentProps<typeof View> &
    VariantProps<typeof avatarVariants> & { className?: string }) {
    const [status, setStatus] = React.useState<Status>('idle');

    return (
        <AvatarContext.Provider value={setStatus}>
            <AvatarStatusContext.Provider value={status}>
                <AvatarSizeContext.Provider value={size ?? 'md'}>
                    <View
                        className={cn(avatarVariants({ size }), className)}
                        {...props}
                    />
                </AvatarSizeContext.Provider>
            </AvatarStatusContext.Provider>
        </AvatarContext.Provider>
    );
}

type AvatarImageProps = {
    src: string;
    alt: string;
    className?: string;
    contentFit?: React.ComponentProps<typeof ExpoImage>['contentFit'];
};

// Keyed by src, so a new src starts over, also after an earlier error.
function AvatarImage(props: AvatarImageProps) {
    return <LoadingImage key={props.src} {...props} />;
}

function LoadingImage({
    src,
    alt,
    className,
    contentFit = 'cover',
}: AvatarImageProps) {
    const setStatus = React.useContext(AvatarContext);
    const status = React.useContext(AvatarStatusContext);

    if (status === 'error') {
        return null;
    }

    return (
        <StyledImage
            source={{ uri: src }}
            alt={alt}
            contentFit={contentFit}
            onLoadStart={() => setStatus('loading')}
            onLoad={() => setStatus('loaded')}
            onError={() => setStatus('error')}
            className={cn('absolute inset-0 size-full', className)}
        />
    );
}

function AvatarFallback({
    className,
    textClassName,
    children,
    ...props
}: React.ComponentProps<typeof View> & {
    className?: string;
    textClassName?: string;
}) {
    const status = React.useContext(AvatarStatusContext);
    const size = React.useContext(AvatarSizeContext);

    if (status === 'loaded') {
        return null;
    }

    return (
        <View
            className={cn(
                'bg-primary-tint size-full items-center justify-center rounded-full',
                className,
            )}
            {...props}
        >
            {wrapTextChildren(children, {
                className: cn(
                    'text-primary-text font-semibold',
                    FALLBACK_TEXT[size],
                    textClassName,
                ),
            })}
        </View>
    );
}

export { Avatar, AvatarFallback, AvatarImage };
