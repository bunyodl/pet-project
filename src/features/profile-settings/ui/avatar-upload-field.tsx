import { Image } from 'expo-image';
import { Plus } from 'lucide-react-native';
import { Pressable, View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

import { useAvatarCropSession } from '../model/hooks/use-avatar-crop-session';
import type { PickedAvatar } from '../types/picked-avatar.type';

interface AvatarUploadFieldProps {
    value?: PickedAvatar | null;
    currentProfilePictureUrl?: string | null;
    onChange: (file: PickedAvatar | null) => void;
    onBlur?: () => void;
    disabled?: boolean;
}

export function AvatarUploadField({
    value = null,
    currentProfilePictureUrl = null,
    onChange,
    onBlur,
    disabled = false,
}: AvatarUploadFieldProps) {
    const { isProcessing, handlePick } = useAvatarCropSession({
        onChange,
        onBlur,
        disabled,
    });
    const previewUrl = value?.uri ?? currentProfilePictureUrl;

    return (
        <Pressable
            role="button"
            onPress={handlePick}
            disabled={disabled || isProcessing}
            className={cn(
                'border-border bg-background active:bg-muted/30 h-[96px] w-[186px] flex-row items-center gap-2.5 rounded-[10px] border border-dashed px-3 py-2',
                (disabled || isProcessing) && 'opacity-60',
            )}
        >
            {previewUrl ? (
                <Image
                    source={{ uri: previewUrl }}
                    alt="Profile picture preview"
                    contentFit="cover"
                    className="border-border size-[52px] shrink-0 rounded-full border"
                />
            ) : (
                <View className="size-8 items-center justify-center">
                    <Icon
                        as={Plus}
                        size={18}
                        strokeWidth={2}
                        className="text-dust"
                    />
                </View>
            )}
            <Text className="text-dust text-sm leading-5 font-medium tracking-[0.28px]">
                {isProcessing
                    ? 'Processing photo...'
                    : previewUrl
                      ? 'Change Profile'
                      : 'Upload profile picture'}
            </Text>
        </Pressable>
    );
}
