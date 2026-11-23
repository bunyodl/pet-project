import { Text } from '@/shared/ui/text';

export function WeekHeader({ label }: { label: string }) {
    return (
        <Text
            role="heading"
            aria-level={2}
            className="text-label-caps text-text-muted mt-5.5 mb-1.5 font-semibold uppercase"
        >
            {label}
        </Text>
    );
}
