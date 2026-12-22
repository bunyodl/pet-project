import * as AlertDialogPrimitive from '@rn-primitives/alert-dialog';

import { cn } from '@/shared/lib/class-names/cn';
import { useAlertDialogLook } from '@/shared/ui/alert-dialog-look';
import { Button, type ButtonProps } from '@/shared/ui/button';

type AlertDialogActionProps = ButtonProps & { closeOnPress?: boolean };

function AlertDialogAction({
    className,
    closeOnPress = true,
    ...props
}: AlertDialogActionProps) {
    const { variant, destructive } = useAlertDialogLook();
    const designed = variant === 'designed';
    const button = (
        <Button
            variant={designed && !destructive ? 'ink' : 'danger'}
            size={designed ? 'default' : 'xl'}
            className={cn(designed ? 'w-full' : 'flex-1', className)}
            {...props}
        />
    );

    return closeOnPress ? (
        <AlertDialogPrimitive.Action asChild>
            {button}
        </AlertDialogPrimitive.Action>
    ) : (
        button
    );
}

function AlertDialogCancel({ className, ...props }: ButtonProps) {
    const designed = useAlertDialogLook().variant === 'designed';

    return (
        <AlertDialogPrimitive.Cancel asChild>
            <Button
                variant="outline"
                size="xl"
                shape={designed ? 'default' : undefined}
                className={cn(
                    designed ? 'w-full rounded-lg' : 'flex-1',
                    className,
                )}
                textClassName={designed ? 'text-body font-medium' : undefined}
                {...props}
            />
        </AlertDialogPrimitive.Cancel>
    );
}

export { AlertDialogAction, AlertDialogCancel };
