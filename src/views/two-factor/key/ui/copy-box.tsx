import { Copy } from 'lucide-react-native';
import { View } from 'react-native';

import { MONO_BOLD } from '@/views/two-factor/key/config/mono-bold';
import { useCopyText } from '@/views/two-factor/key/model/hooks/use-copy-text';

import { PillAction } from '@/features/two-factor';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

type CopyBoxProps = {
    label: string;
    value: string;
    monospace?: boolean;
};

export function CopyBox({ label, value, monospace }: CopyBoxProps) {
    const copy = useCopyText();

    return (
        <View className="bg-surface flex-row items-center gap-3 rounded-lg px-3.5 py-3">
            <View className="min-w-0 flex-1 gap-[3px]">
                <Text className="text-micro text-text-muted font-semibold">
                    {label}
                </Text>
                <Text
                    selectable
                    style={monospace ? MONO_BOLD : undefined}
                    className={cn(
                        'text-body font-bold',
                        monospace && 'text-number-sm font-mono tracking-[1px]',
                    )}
                >
                    {value}
                </Text>
            </View>
            <PillAction
                label="Copy"
                icon={Copy}
                aria-label={`Copy ${label}`}
                textClassName="text-caption"
                onPress={() => copy(value)}
            />
        </View>
    );
}
