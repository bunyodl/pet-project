import { memo } from 'react';

import { Button, type ButtonProps } from '@/shared/ui/button';

type SubmitButtonProps = ButtonProps & {
    title?: string;
    isLoading: boolean;
};

export const SubmitButton = memo(function SubmitButton({
    title = 'Submit',
    shape = 'greyball',
    isLoading,
    ...props
}: SubmitButtonProps) {
    return (
        <Button shape={shape} loading={isLoading} {...props}>
            {title}
        </Button>
    );
});
