import { useState } from 'react';
import { View } from 'react-native';

import { HeroBackgroundDecorArt } from '@/shared/assets/svg/hero-background-decor-art';
import { cn } from '@/shared/lib/class-names/cn';

type HeroBackgroundDecorProps = {
    className?: string;
    classNameImage?: string;
};

/** Decorative hero background: ignores touches, hidden from screen readers. */
export function HeroBackgroundDecor({
    className,
    classNameImage,
}: HeroBackgroundDecorProps) {
    // The art needs a number: its box is `w-full max-w-120`, measured here.
    const [width, setWidth] = useState(0);

    return (
        <View
            aria-hidden
            pointerEvents="none"
            className={cn(
                'absolute inset-0 items-center justify-center overflow-visible',
                className,
            )}
        >
            <View
                className={cn('w-full max-w-120', classNameImage)}
                style={{ aspectRatio: 774 / 331 }}
                onLayout={event => setWidth(event.nativeEvent.layout.width)}
            >
                {width > 0 && <HeroBackgroundDecorArt width={width} />}
            </View>
        </View>
    );
}
