import { toast } from 'sonner-native';

import {
    type ToastAction,
    ToastView,
    type ToastViewProps,
} from '@/shared/ui/toast-view';

type ShowToastOptions = Omit<ToastViewProps, 'action'> & {
    action?: ToastAction;
};

function showToast({ action, ...view }: ShowToastOptions) {
    const id = toast.custom(
        <ToastView
            {...view}
            action={
                action && {
                    label: action.label,
                    onPress: () => {
                        action.onPress();
                        toast.dismiss(id);
                    },
                }
            }
        />,
    );
    return id;
}

export type { ShowToastOptions };
export { showToast };
