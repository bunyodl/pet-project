import { LogOut } from 'lucide-react-native';
import { View } from 'react-native';

import {
    AlertDialogDescription,
    AlertDialogTitle,
} from '@/shared/ui/alert-dialog';
import { Icon } from '@/shared/ui/icon';

export function SignOutDialogHeader() {
    return (
        <View className="items-start gap-3.5">
            <View className="bg-surface size-12 items-center justify-center rounded-full">
                <Icon as={LogOut} className="text-ink size-6" />
            </View>
            <AlertDialogTitle className="text-section font-semibold">
                Sign Out?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-body leading-[1.55]">
                Your follows and saved events stay in your account. You can keep
                browsing as a guest.
            </AlertDialogDescription>
        </View>
    );
}
