import { memo } from 'react';

import { Button, type ButtonProps } from '@/shared/ui/button';
import { Spinner } from '@/shared/ui/spinner';
import { cn } from '@/shared/utils/cn';

type SubmitButtonProps = ButtonProps & {
    title?: string;
    isLoading: boolean;
};

export const SubmitButton = memo(function SubmitButton({
    title = 'Submit',
    size = 'default',
    shape = 'greyball',
    className,
    disabled,
    isLoading,
    ...props
}: SubmitButtonProps) {
    return (
        <Button
            size={size}
            shape={shape}
            className={cn('gap-2', className)}
            disabled={isLoading || disabled}
            {...props}
        >
            {isLoading && <Spinner className="size-4" />}
            {title}
        </Button>
    );
});
