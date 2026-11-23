import { SquareArrowOutUpRight } from 'lucide-react-native';
import { Pressable, View } from 'react-native';

import { getValidImageSrc } from '@/shared/lib/images/get-valid-image-src';
import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar';
import type { FloatingSelectOption } from '@/shared/ui/floating-label-select/model/types';
import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

interface SelectOptionProps {
    option: FloatingSelectOption;
    includeImage?: boolean;
    onLinkPress?: (href: string) => void;
}

export function SelectOption({
    option,
    includeImage = true,
    onLinkPress,
}: SelectOptionProps) {
    const { href } = option;
    const imageSrc = getValidImageSrc(option.imageURI);

    return (
        <View className="w-full flex-row items-center gap-3">
            {includeImage && (
                <Avatar className="border-border size-10 shrink-0 rounded-full border">
                    {imageSrc && (
                        <AvatarImage
                            src={imageSrc}
                            alt={option.label}
                            contentFit="contain"
                        />
                    )}
                    <AvatarFallback
                        className="bg-muted"
                        textClassName="text-foreground text-[14px] leading-none font-semibold"
                    >
                        {initialsFormatter(option.label)}
                    </AvatarFallback>
                </Avatar>
            )}

            <View className="min-w-0 flex-1 gap-0.5">
                <Text className="text-[14px] leading-[20px] font-medium">
                    {option.label}
                </Text>
                {option.description ? (
                    <Text className="text-dust text-[12px] leading-[16px]">
                        {option.description}
                    </Text>
                ) : null}
            </View>

            {href ? (
                <Pressable
                    role="link"
                    aria-label={`View ${option.label}`}
                    hitSlop={12}
                    onPress={() => onLinkPress?.(href)}
                    className="shrink-0"
                >
                    <Icon
                        as={SquareArrowOutUpRight}
                        className="text-primary size-5"
                    />
                </Pressable>
            ) : null}
        </View>
    );
}
