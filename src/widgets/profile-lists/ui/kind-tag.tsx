import { Text } from '@/shared/ui/text';

export function KindTag({ label }: { label: string }) {
    return (
        <Text className="text-micro text-text-muted shrink-0 font-semibold">
            {label}
        </Text>
    );
}
