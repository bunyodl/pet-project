import type { ReactNode } from 'react';

import { KeyboardAwareScrollView } from '@/shared/ui/keyboard-aware-scroll-view';

/** Content of one auth screen, centred and kept above the keyboard. */
export function AuthScreen({ children }: { children: ReactNode }) {
    return (
        <KeyboardAwareScrollView
            className="bg-background"
            contentContainerClassName="pb-safe-offset-12 w-full grow items-center justify-center px-6 pt-12"
        >
            {children}
        </KeyboardAwareScrollView>
    );
}
