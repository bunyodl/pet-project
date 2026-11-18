import { LogOut } from 'lucide-react-native';
import { toast } from 'sonner-native';

import { requireOnline } from '@/shared/lib/offline/require-online';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from '@/shared/ui/alert-dialog';
import { Button } from '@/shared/ui/button';
import { DropdownMenuItem } from '@/shared/ui/dropdown-menu';
import { Icon } from '@/shared/ui/icon';
import { cn } from '@/shared/utils/cn';

import { useLogoutMutation } from '../model/hooks/use-logout-mutation';

interface SignOutButtonProps {
    className?: string;
    variant: 'mobile' | 'dropdown';
}

export function SignOutButton({ className, variant }: SignOutButtonProps) {
    const { mutateAsync, isPending } = useLogoutMutation();

    // Not `mutate(..., { onError })`: that stays silent once this button has
    // unmounted, such as when its menu closed while the request ran.
    const handleSignOut = () => {
        if (!requireOnline()) return;
        mutateAsync().catch((error: Error) => toast.error(error.message));
    };

    return (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                {variant === 'dropdown' ? (
                    <DropdownMenuItem
                        // The menu stays mounted while the dialog opens.
                        closeOnPress={false}
                        disabled={isPending}
                        className={cn('gap-2 px-5 py-5', className)}
                        textClassName="font-medium"
                    >
                        <Icon as={LogOut} className="text-foreground size-5" />
                        Sign out
                    </DropdownMenuItem>
                ) : (
                    <Button
                        variant="secondary"
                        disabled={isPending}
                        className={cn('h-8', className)}
                        textClassName="text-xs leading-[1.6] font-semibold"
                    >
                        <Icon as={LogOut} className="size-4" />
                        Sign out
                    </Button>
                )}
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>
                        Are you sure you want to logout?
                    </AlertDialogTitle>
                    <AlertDialogDescription>
                        You will be signed out of your account. You can sign in
                        again at any time.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction
                        onPress={handleSignOut}
                        disabled={isPending}
                    >
                        {isPending ? 'Signing out...' : 'Sign out'}
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
