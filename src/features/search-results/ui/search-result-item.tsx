import { Link } from 'expo-router';
import { Pressable, View } from 'react-native';

import { routes } from '@/shared/config/routes';
import { getValidImageSrc } from '@/shared/lib/images/get-valid-image-src';
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar';
import { Text } from '@/shared/ui/text';

import type { SearchResultEntity } from '../types/search-result-entity.type';

interface SearchResultItemProps {
    result: SearchResultEntity;
    onItemClick?: () => void;
}

export function SearchResultItem({
    result,
    onItemClick,
}: SearchResultItemProps) {
    const imageSrc = getValidImageSrc(result.imageUrl);

    return (
        <Link href={routes.fromPath(result.link)} onPress={onItemClick} asChild>
            <Pressable
                role="link"
                aria-label={result.title}
                className="border-line-1 active:bg-surface-5 w-full flex-row items-center gap-4 rounded-lg border p-2"
            >
                <Avatar className="h-12 w-12 shrink-0 rounded-full">
                    {imageSrc ? (
                        <AvatarImage
                            src={imageSrc}
                            alt={result.title}
                            contentFit="cover"
                        />
                    ) : null}
                    <AvatarFallback
                        className="bg-line-1"
                        textClassName="text-foreground font-semibold"
                    >
                        {result.initials}
                    </AvatarFallback>
                </Avatar>
                <View className="min-w-0 flex-1 flex-col gap-1">
                    <Text
                        numberOfLines={1}
                        className="text-foreground text-base font-semibold"
                    >
                        {result.title}
                    </Text>
                    {result.subtitle ? (
                        <Text
                            numberOfLines={1}
                            className="text-tone-1 text-sm leading-none font-medium"
                        >
                            {result.subtitle}
                        </Text>
                    ) : null}
                </View>
            </Pressable>
        </Link>
    );
}
