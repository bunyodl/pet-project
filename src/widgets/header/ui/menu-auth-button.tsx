import { LogIn, LogOut } from 'lucide-react-native';

import type { UserDetails } from '@/shared/lib/session/auth-client';
import { Button } from '@/shared/ui/button';
import { Icon } from '@/shared/ui/icon';
import { Skeleton } from '@/shared/ui/skeleton';

type MenuAuthButtonProps = {
    user: UserDetails | null | undefined;
    isPending: boolean;
    onSignIn: () => void;
};

/** Web SheetFooter of the menu. */
export function MenuAuthButton({
    user,
    isPending,
    onSignIn,
}: MenuAuthButtonProps) {
    if (isPending) {
        return <Skeleton className="h-10 w-full rounded-full" />;
    }
    if (user) {
        // Disabled until GM-213 mounts the real sign-out (GM-205).
        return (
            <Button
                variant="secondary"
                className="h-8 w-full"
                textClassName="text-xs leading-[1.6] font-semibold"
                disabled
            >
                <Icon as={LogOut} className="size-4" />
                Sign out
            </Button>
        );
    }
    return (
        <Button
            variant="outline"
            shape="pill"
            className="w-full"
            onPress={onSignIn}
        >
            <Icon as={LogIn} className="size-4" />
            Sign in
        </Button>
    );
}
