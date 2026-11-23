import { SECTION_TITLE_CLASS } from '@/views/onboarding/config/personalize/personalize-style';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

type SectionTitleProps = { title: string; className?: string };

export function SectionTitle({ title, className }: SectionTitleProps) {
    return (
        <Text
            role="heading"
            aria-level={2}
            className={cn(SECTION_TITLE_CLASS, className)}
        >
            {title}
        </Text>
    );
}
