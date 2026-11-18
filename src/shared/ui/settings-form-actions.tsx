import { View } from 'react-native';

import { Button } from '@/shared/ui/button';

type SettingsFormActionsProps = {
    onCancel: () => void;
    onSubmit: () => void;
    isPending: boolean;
    isSubmitDisabled: boolean;
};

export function SettingsFormActions({
    onCancel,
    onSubmit,
    isPending,
    isSubmitDisabled,
}: SettingsFormActionsProps) {
    return (
        <View className="flex-row items-center justify-center gap-3 pt-2">
            <Button
                variant="muted"
                onPress={onCancel}
                disabled={isPending}
                className="h-10 min-w-[80px]"
            >
                Cancel
            </Button>
            <Button
                onPress={onSubmit}
                disabled={isPending || isSubmitDisabled}
                className="h-10 min-w-[80px]"
            >
                {isPending ? 'Saving...' : 'Save'}
            </Button>
        </View>
    );
}
