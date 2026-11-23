import type { ComponentType } from 'react';
import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import { Icon } from '@/shared/ui/icon';
import {
    AthletesIcon,
    CoachesIcon,
    DesktopIcon,
    EventOrganizersIcon,
    MiscellaneousIcon,
} from '@/shared/ui/icons';
import { Text } from '@/shared/ui/text';

import type { Service } from '../../model/services-data';

const iconMap: Record<string, ComponentType<{ size?: number }>> = {
    users: AthletesIcon,
    trophy: EventOrganizersIcon,
    whistle: CoachesIcon,
    monitor: DesktopIcon,
    megaphone: MiscellaneousIcon,
};

interface ServiceCardProps {
    service: Service;
    className?: string;
}

export function ServiceCard({ service, className }: ServiceCardProps) {
    const ServiceIcon = iconMap[service.icon];

    return (
        <Card
            className={cn(
                'bg-card h-full w-full flex-col gap-4 rounded-2xl p-4 shadow-none',
                className,
            )}
        >
            <CardContent className="flex-col gap-4 p-0">
                <View className="border-primary bg-accent size-[42px] items-center justify-center rounded-full border-2">
                    {ServiceIcon && (
                        <Icon
                            as={ServiceIcon}
                            className="text-primary size-6"
                            strokeWidth={2}
                        />
                    )}
                </View>

                <View className="gap-1">
                    <CardHeader className="p-0">
                        <CardTitle textClassName="font-semibold text-base text-secondary leading-[1.8]">
                            {service.title}
                        </CardTitle>
                    </CardHeader>
                    <Text className="text-secondary text-sm leading-[1.4] font-normal">
                        {service.subtitle}
                    </Text>
                </View>
            </CardContent>
        </Card>
    );
}
