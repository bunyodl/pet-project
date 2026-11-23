import { Image } from 'expo-image';
import { View } from 'react-native';
import { withUniwind } from 'uniwind';

import { cn } from '@/shared/lib/class-names/cn';

const StyledImage = withUniwind(Image);

type CountryFlagProps = {
    src: string;
    alt: string;
    className?: string;
};

/** Flag URLs are remote SVGs; callers give the size through `className`. */
export function CountryFlag({ src, alt, className }: CountryFlagProps) {
    return (
        <View className={cn('overflow-hidden rounded', className)}>
            <StyledImage
                source={{ uri: src }}
                alt={alt}
                contentFit="cover"
                className="size-full"
            />
        </View>
    );
}
