import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';

type ProgressDotsProps = { step: number; total: number };

export function ProgressDots({ step, total }: ProgressDotsProps) {
    const dots = Array.from({ length: total }, (_, index) => index + 1);

    return (
        <View
            role="progressbar"
            aria-label={`Step ${step} of ${total}`}
            aria-valuemin={1}
            aria-valuemax={total}
            aria-valuenow={step}
            className="flex-row gap-1.5"
        >
            {dots.map(dot => (
                <View
                    key={dot}
                    className={cn(
                        'h-1.5 rounded-[3px]',
                        dot === step
                            ? 'bg-primary w-7'
                            : 'bg-control-off w-1.5',
                    )}
                />
            ))}
        </View>
    );
}
