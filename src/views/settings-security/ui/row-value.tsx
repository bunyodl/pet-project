import { Text } from '@/shared/ui/text';

export function RowValue({ label }: { label: string }) {
    return <Text className="text-body-sm text-text-muted">{label}</Text>;
}
