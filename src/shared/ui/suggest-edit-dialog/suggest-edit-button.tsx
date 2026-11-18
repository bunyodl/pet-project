import { Pencil } from 'lucide-react-native';
import type * as React from 'react';
import type { View } from 'react-native';

import { Button, type ButtonProps } from '@/shared/ui/button';
import { Icon } from '@/shared/ui/icon';
import { cn } from '@/shared/utils/cn';

// Round pencil trigger. The kit Dialog trigger (`asChild`) hands it ref and
// press props through `...props`. Visual size stays 30; `hitSlop` 7 makes the
// touch area 44.
function SuggestEditButton({
    className,
    ref,
    'aria-label': ariaLabel = 'Suggest an edit',
    ...props
}: ButtonProps & { ref?: React.Ref<View> }) {
    return (
        <Button
            ref={ref}
            variant="ghost"
            shape="pill"
            hitSlop={7}
            className={cn(
                'border-primary bg-background active:bg-background/80 size-[30px] border p-0',
                className,
            )}
            aria-label={ariaLabel}
            {...props}
        >
            <Icon as={Pencil} className="text-primary size-4" strokeWidth={2} />
        </Button>
    );
}

export { SuggestEditButton };
