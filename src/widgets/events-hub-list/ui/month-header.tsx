import { Text } from '@/shared/ui/text';

export function MonthHeader({ label }: { label: string }) {
    return (
        <Text
            role="heading"
            className="text-label-caps text-text-muted px-4 pt-7 pb-1.5 font-semibold uppercase"
        >
            {label}
        </Text>
    );
}
