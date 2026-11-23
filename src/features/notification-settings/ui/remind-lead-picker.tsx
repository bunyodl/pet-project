import { View } from 'react-native';

import { REMIND_LEADS } from '@/features/notification-settings/config/notification-groups';

import { cn } from '@/shared/lib/class-names/cn';
import { Pill } from '@/shared/ui/pill';
import { Text } from '@/shared/ui/text';

type RemindLeadPickerProps = {
    minutes: number;
    onChange: (minutes: number) => void;
};

export function RemindLeadPicker({ minutes, onChange }: RemindLeadPickerProps) {
    return (
        <View className="gap-2.5">
            <Text
                role="heading"
                className="text-label-caps text-text-muted ml-1 font-semibold uppercase"
            >
                Remind Me
            </Text>
            <View
                role="radiogroup"
                aria-label="Remind me"
                className="flex-row gap-2"
            >
                {REMIND_LEADS.map(lead => {
                    const selected = lead.minutes === minutes;
                    return (
                        <Pill
                            key={lead.minutes}
                            role="radio"
                            variant="off"
                            size="lg"
                            pressed={selected}
                            onPress={() => onChange(lead.minutes)}
                            className={cn(
                                'flex-1 px-1',
                                selected
                                    ? 'bg-ink border-ink'
                                    : 'bg-background',
                            )}
                            textClassName={cn(
                                'text-body-sm font-medium',
                                selected && 'text-on-dark',
                            )}
                        >
                            {lead.label}
                        </Pill>
                    );
                })}
            </View>
        </View>
    );
}
