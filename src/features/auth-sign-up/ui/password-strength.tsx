import { Check, Circle } from 'lucide-react-native';
import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

import {
    getPasswordStrength,
    PASSWORD_CHECKLIST,
    PASSWORD_STRENGTH_SEGMENTS,
} from '../lib/password-strength';

const SEGMENTS = Array.from(
    { length: PASSWORD_STRENGTH_SEGMENTS },
    (_, i) => i,
);

export function PasswordStrength({ password }: { password: string }) {
    const strength = getPasswordStrength(password);

    return (
        <View className="gap-2">
            <View aria-hidden className="mt-0.5 flex-row gap-1">
                {SEGMENTS.map(segment => (
                    <View
                        key={segment}
                        className={cn(
                            'h-1 flex-1 rounded-[2px]',
                            segment < strength ? 'bg-fighter-won' : 'bg-border',
                        )}
                    />
                ))}
            </View>
            <View className="gap-1.5">
                {PASSWORD_CHECKLIST.map(rule => {
                    const met = rule.validate(password);

                    return (
                        <View
                            key={rule.id}
                            accessible
                            aria-label={`${rule.label}, ${met ? 'done' : 'not yet'}`}
                            className="flex-row items-center gap-2"
                        >
                            <Icon
                                as={met ? Check : Circle}
                                strokeWidth={met ? 3 : 2}
                                className={cn(
                                    'size-3.5',
                                    met ? 'text-win' : 'text-text-muted',
                                )}
                            />
                            <Text
                                className={cn(
                                    'text-caption',
                                    met ? 'text-win' : 'text-text-muted',
                                )}
                            >
                                {rule.label}
                            </Text>
                        </View>
                    );
                })}
            </View>
        </View>
    );
}
