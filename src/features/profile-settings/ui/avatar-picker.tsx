import { Camera } from 'lucide-react-native';
import { Pressable, View } from 'react-native';

import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar';
import { Icon } from '@/shared/ui/icon';
import { Spinner } from '@/shared/ui/spinner';
import { Text } from '@/shared/ui/text';

type AvatarPickerProps = {
    initials: string;
    imageUrl?: string | null;
    busy: boolean;
    disabled: boolean;
    onPick: () => void;
};

export function AvatarPicker({
    initials,
    imageUrl,
    busy,
    disabled,
    onPick,
}: AvatarPickerProps) {
    return (
        <View className="items-center gap-3 px-4 pt-7">
            <Pressable
                aria-hidden
                disabled={disabled || busy}
                onPress={onPick}
                className="size-26"
            >
                <Avatar className="size-26">
                    {imageUrl ? (
                        <AvatarImage src={imageUrl} alt="Profile picture" />
                    ) : null}
                    <AvatarFallback textClassName="text-[34px]">
                        {initials}
                    </AvatarFallback>
                    {busy ? (
                        <View className="bg-scrim absolute inset-0 items-center justify-center">
                            <Spinner className="text-on-dark size-6" />
                        </View>
                    ) : null}
                </Avatar>
                <View className="bg-primary border-background absolute right-0 bottom-0 size-8.5 items-center justify-center rounded-full border-[3px]">
                    <Icon as={Camera} className="text-on-dark size-4" />
                </View>
            </Pressable>
            <Pressable
                role="button"
                disabled={busy}
                onPress={onPick}
                className="h-11 justify-center active:opacity-70"
            >
                <Text className="text-body text-primary-text font-medium">
                    Change Photo
                </Text>
            </Pressable>
        </View>
    );
}
