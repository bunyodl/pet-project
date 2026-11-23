import { Check, X } from 'lucide-react-native';
import { View } from 'react-native';

import {
    type PasswordValidationResult,
    usePasswordValidation,
} from '@/shared/hooks/use-password-validation';
import { cn } from '@/shared/lib/class-names/cn';
import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

type PasswordRequirementsPopupProps = {
    password: string;
    open: boolean;
};

function PasswordRequirementItem({
    result,
}: {
    result: PasswordValidationResult;
}) {
    const color = result.isValid ? 'text-success' : 'text-destructive';

    return (
        <View className="flex-row items-center gap-2">
            <Icon
                as={result.isValid ? Check : X}
                className={cn('size-4', color)}
            />
            <Text className={cn('text-sm leading-5', color)}>
                {result.rule.label}
            </Text>
        </View>
    );
}

export function PasswordRequirementsPopup({
    password,
    open,
}: PasswordRequirementsPopupProps) {
    const { results } = usePasswordValidation(password);

    if (!open) {
        return null;
    }

    return (
        <View
            pointerEvents="none"
            className="border-border bg-popover absolute bottom-full left-0 z-50 mb-4 rounded-md border p-3 shadow-md"
        >
            <View className="flex-col gap-2">
                <Text className="text-muted-foreground mb-1 text-xs font-medium">
                    Password requirements:
                </Text>
                {results.map(result => (
                    <PasswordRequirementItem
                        key={result.rule.id}
                        result={result}
                    />
                ))}
            </View>
        </View>
    );
}
