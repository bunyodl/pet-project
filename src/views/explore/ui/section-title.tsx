import { Text } from '@/shared/ui/text';

export function SectionTitle({ title }: { title: string }) {
    return (
        <Text
            role="heading"
            aria-level={2}
            className="text-section font-semibold"
        >
            {title}
        </Text>
    );
}
