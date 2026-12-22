import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Input } from '@/shared/ui/input';
import { Text } from '@/shared/ui/text';

import { MONO_BOLD } from '../config/mono-bold';
import { BACKUP_HELP } from '../config/sign-in-code-copy';
import { CodeIntro } from './code-intro';

type BackupFieldsProps = {
    code: string;
    onChangeCode: (code: string) => void;
    error?: string;
};

export function BackupFields({ code, onChangeCode, error }: BackupFieldsProps) {
    const invalid = error !== undefined;

    return (
        <View className="gap-4.5">
            <CodeIntro
                title="Use a Backup Code"
                body="Enter one of the backup codes you saved when you set up two-factor. Each code works once."
            />
            <View className="gap-1.5">
                <Input
                    aria-label="Backup code"
                    aria-invalid={invalid}
                    value={code}
                    onChangeText={onChangeCode}
                    autoFocus
                    autoCapitalize="characters"
                    autoCorrect={false}
                    style={MONO_BOLD}
                    className={cn(
                        'text-section h-14.5 rounded-lg border-2 px-[15px] font-mono tracking-[2px]',
                        invalid ? 'border-loss' : 'border-primary',
                    )}
                />
                {invalid ? (
                    <Text role="alert" className="text-caption text-loss">
                        {error}
                    </Text>
                ) : (
                    <Text className="text-caption text-text-muted">
                        {BACKUP_HELP}
                    </Text>
                )}
            </View>
        </View>
    );
}
