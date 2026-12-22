import { Text } from '@/shared/ui/text';

export function SearchGroupTitle({ title }: { title: string }) {
    return (
        <Text
            role="heading"
            className="text-label-caps text-text-muted pt-4 pb-1 font-semibold uppercase"
        >
            {title}
        </Text>
    );
}
