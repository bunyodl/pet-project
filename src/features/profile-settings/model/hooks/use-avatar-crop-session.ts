import * as ImagePicker from 'expo-image-picker';
import { useRef, useState } from 'react';
import { toast } from 'sonner-native';

import { prepareAvatar } from '../../lib/prepare-avatar';
import type { PickedAvatar } from '../../types/picked-avatar.type';

const PICKER_ERROR_MESSAGE = 'Failed to crop image. Please try another file.';

interface UseAvatarCropSessionParams {
    onChange: (file: PickedAvatar | null) => void;
    onBlur?: () => void;
    disabled?: boolean;
}

function openPicker() {
    return ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 1,
    });
}

export function useAvatarCropSession({
    onChange,
    onBlur,
    disabled = false,
}: UseAvatarCropSessionParams) {
    const isBusyRef = useRef(false);
    const [isProcessing, setIsProcessing] = useState(false);

    const pick = async () => {
        isBusyRef.current = true;
        try {
            let result: Awaited<ReturnType<typeof openPicker>>;
            try {
                result = await openPicker();
            } catch {
                toast.error(PICKER_ERROR_MESSAGE);
                return;
            }
            const asset = result.canceled ? undefined : result.assets[0];
            if (!asset) {
                return;
            }

            setIsProcessing(true);
            try {
                const avatar = await prepareAvatar(asset);
                onChange(avatar);
                onBlur?.();
            } catch (error) {
                toast.error(
                    error instanceof Error
                        ? error.message
                        : PICKER_ERROR_MESSAGE,
                );
            }
        } finally {
            isBusyRef.current = false;
            setIsProcessing(false);
        }
    };

    const handlePick = () => {
        if (disabled || isBusyRef.current) {
            return;
        }
        void pick();
    };

    return { isProcessing, handlePick };
}
