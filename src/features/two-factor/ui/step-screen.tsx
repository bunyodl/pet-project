import type { ReactNode } from 'react';
import { View } from 'react-native';

import { KeyboardAwareScrollView } from '@/shared/ui/keyboard-aware-scroll-view';
import { ScreenEnter } from '@/shared/ui/screen-enter';
import { ScreenHeader } from '@/shared/ui/screen-header';

type StepScreenProps = {
    backLabel: string;
    onBack: () => void;
    step?: 1 | 2 | 3;
    footer?: ReactNode;
    children: ReactNode;
};

export function StepScreen({
    backLabel,
    onBack,
    step,
    footer,
    children,
}: StepScreenProps) {
    return (
        <ScreenEnter>
            <View className="bg-background flex-1">
                <ScreenHeader
                    className="px-4"
                    backLabel={backLabel}
                    onBack={onBack}
                    step={step === undefined ? undefined : `Step ${step} of 3`}
                />
                <KeyboardAwareScrollView contentContainerClassName="grow gap-4.5 px-6 pt-5 pb-8.5">
                    {children}
                    {footer === undefined ? null : (
                        <View className="mt-auto gap-1.5">{footer}</View>
                    )}
                </KeyboardAwareScrollView>
            </View>
        </ScreenEnter>
    );
}
