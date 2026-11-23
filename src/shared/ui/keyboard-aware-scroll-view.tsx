import type { Ref } from 'react';
import {
    type KeyboardAwareScrollViewRef,
    KeyboardAwareScrollView as KeyboardControllerScrollView,
    type KeyboardAwareScrollViewProps as KeyboardControllerScrollViewProps,
} from 'react-native-keyboard-controller';

import { cn } from '@/shared/lib/class-names/cn';

type KeyboardAwareScrollViewProps = KeyboardControllerScrollViewProps & {
    className?: string;
    contentContainerClassName?: string;
    ref?: Ref<KeyboardAwareScrollViewRef>;
};

// The one scroll container for form screens: keeps the focused field above
// the keyboard on iOS and Android. Screens add no keyboard handling.
function KeyboardAwareScrollView({
    bottomOffset = 24,
    className,
    contentContainerClassName,
    ref,
    ...props
}: KeyboardAwareScrollViewProps) {
    return (
        <KeyboardControllerScrollView
            ref={ref}
            bottomOffset={bottomOffset}
            keyboardShouldPersistTaps="handled"
            className={cn('flex-1', className)}
            contentContainerClassName={contentContainerClassName}
            {...props}
        />
    );
}

export type { KeyboardAwareScrollViewProps };
export { KeyboardAwareScrollView };
