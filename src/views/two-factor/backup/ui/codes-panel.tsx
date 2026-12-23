import { View } from 'react-native';

import { MONO_BOLD } from '@/views/two-factor/backup/config/backup-file';

import { Text } from '@/shared/ui/text';

interface CodesPanelProps {
    codes: string[];
}

export function CodesPanel({ codes }: CodesPanelProps) {
    return (
        <View className="bg-surface flex-row flex-wrap rounded-xl px-3 py-2">
            {codes.map(code => (
                <Text
                    key={code}
                    selectable
                    style={MONO_BOLD}
                    className="text-body w-1/2 py-2.5 text-center font-mono font-bold tracking-[1px]"
                >
                    {code}
                </Text>
            ))}
        </View>
    );
}
