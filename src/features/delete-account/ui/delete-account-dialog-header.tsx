import { Trash2 } from 'lucide-react-native';
import { View } from 'react-native';

import {
    AlertDialogDescription,
    AlertDialogTitle,
} from '@/shared/ui/alert-dialog';
import { Icon } from '@/shared/ui/icon';

export function DeleteAccountDialogHeader() {
    return (
        <View className="items-start gap-3.5">
            <View className="bg-loss-bg size-12 items-center justify-center rounded-full">
                <Icon as={Trash2} className="text-loss size-6" />
            </View>
            <AlertDialogTitle className="text-section font-semibold">
                Delete Your Account?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-body leading-[1.55]">
                This permanently removes your profile, follows, saved events and
                reminders. It can't be undone.
            </AlertDialogDescription>
        </View>
    );
}
