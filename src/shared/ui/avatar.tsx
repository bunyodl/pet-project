import { Image as ExpoImage } from 'expo-image';
import * as React from 'react';
import { View } from 'react-native';
import { withUniwind } from 'uniwind';

import { wrapTextChildren } from '@/shared/ui/text';
import { cn } from '@/shared/utils/cn';

type Status = 'idle' | 'loading' | 'loaded' | 'error';

// Web Radix behaviour: the root knows if the image loaded, and the fallback
// shows until it did (also when there is no image, or it failed).
const AvatarContext = React.createContext<(status: Status) => void>(() => {});
const AvatarStatusContext = React.createContext<Status>('idle');

const StyledImage = withUniwind(ExpoImage);

function Avatar({
    className,
    ...props
}: React.ComponentProps<typeof View> & { className?: string }) {
    const [status, setStatus] = React.useState<Status>('idle');

    return (
        <AvatarContext.Provider value={setStatus}>
            <AvatarStatusContext.Provider value={status}>
                <View
                    className={cn(
                        'relative size-8 shrink-0 overflow-hidden rounded-full',
                        className,
                    )}
                    {...props}
                />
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

    React.useEffect(() => {
        setStatus('loading');
        return () => setStatus('idle');
    }, [setStatus]);

    if (status === 'error') {
        return null;
    }

    return (
        <StyledImage
            source={{ uri: src }}
            alt={alt}
            contentFit={contentFit}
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

    if (status === 'loaded') {
        return null;
    }

    return (
        <View
            className={cn(
                'bg-muted size-full items-center justify-center rounded-full',
                className,
            )}
            {...props}
        >
            {wrapTextChildren(children, { className: textClassName })}
        </View>
    );
}

export { Avatar, AvatarFallback, AvatarImage };
