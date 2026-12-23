import { Pressable, View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { showNeedsConnection } from '@/shared/lib/offline/show-needs-connection';
import type { FocusTarget } from '@/shared/ui/overlay-layer';
import { SafeTop } from '@/shared/ui/safe-top';
import { Spinner } from '@/shared/ui/spinner';
import { Text } from '@/shared/ui/text';

interface ProfileFormHeaderProps {
    canSave: boolean;
    saving: boolean;
    online: boolean;
    onCancel: () => void;
    onSave: () => void;
    cancelRef?: FocusTarget;
}

export function ProfileFormHeader({
    canSave,
    saving,
    online,
    onCancel,
    onSave,
    cancelRef,
}: ProfileFormHeaderProps) {
    const looksOff = !online || !canSave;

    const save = () => {
        if (!online) {
            showNeedsConnection();
        } else if (canSave) {
            onSave();
        }
    };

    return (
        <View>
            <SafeTop />
            <View className="border-divider flex-row items-center border-b px-2 pb-3">
                <Pressable
                    ref={cancelRef}
                    role="button"
                    onPress={onCancel}
                    className="min-h-11 w-22 justify-center px-2 active:opacity-70"
                >
                    <Text className="text-body-lg text-foreground">Cancel</Text>
                </Pressable>
                <Text
                    role="heading"
                    aria-level={1}
                    className="flex-1 text-center text-[17px] font-semibold"
                >
                    Edit Profile
                </Text>
                <Pressable
                    role="button"
                    aria-label="Save"
                    aria-disabled={looksOff}
                    onPress={save}
                    className="min-h-11 w-22 items-end justify-center px-2 active:opacity-70"
                >
                    {saving ? (
                        <Spinner className="text-primary-text size-5" />
                    ) : (
                        <Text
                            className={cn(
                                'text-body-lg font-semibold',
                                looksOff ? 'text-text-disabled' : 'text-primary-text',
                            )}
                        >
                            Save
                        </Text>
                    )}
                </Pressable>
            </View>
        </View>
    );
}
