import * as SeparatorPrimitive from '@rn-primitives/separator';

import { cn } from '@/shared/lib/class-names/cn';

function Separator({
    className,
    orientation = 'horizontal',
    decorative = true,
    ...props
}: SeparatorPrimitive.RootProps & { className?: string }) {
    return (
        <SeparatorPrimitive.Root
            decorative={decorative}
            orientation={orientation}
            className={cn(
                'bg-line-1 shrink-0',
                orientation === 'horizontal' ? 'h-px w-full' : 'h-full w-px',
                className,
            )}
            {...props}
        />
    );
}

export { Separator };
