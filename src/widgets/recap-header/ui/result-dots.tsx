import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';

import { DOT_POP } from '../config/recap-header-config';
import type { ResultDot } from '../types/result-dot.type';
import { PopIn } from './pop-in';

export function ResultDots({ dots }: { dots: ResultDot[] }) {
    const right = dots.filter(dot => dot.hit).length;

    return (
        <View
            role="img"
            aria-label={`Results by bout: ${String(right)} right, ${String(dots.length - right)} wrong`}
            className="flex-row gap-1"
        >
            {dots.map((dot, index) => (
                <PopIn
                    key={dot.id}
                    durationMs={DOT_POP.durationMs}
                    delayMs={DOT_POP.delayMs + index * DOT_POP.stepMs}
                    className={cn(
                        'h-2.5 flex-1 rounded-full',
                        dot.hit ? 'bg-fighter-won' : 'bg-on-dark/25',
                    )}
                />
            ))}
        </View>
    );
}
