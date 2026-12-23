import * as DialogPrimitive from '@rn-primitives/dialog';
import X from 'lucide-react-native/icons/x';
import { Pressable } from 'react-native';

import { Icon } from '@/shared/ui/icon';

function DialogCloseButton() {
    return (
        <DialogPrimitive.Close asChild>
            <Pressable
                aria-label="Close"
                hitSlop={14}
                className="absolute top-4 right-4 opacity-70 active:opacity-100"
            >
                <Icon as={X} className="size-4 shrink-0" />
            </Pressable>
        </DialogPrimitive.Close>
    );
}

export { DialogCloseButton };
