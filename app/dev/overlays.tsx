// biome-ignore-all lint/correctness/noReactNativeRawText: demo-only; the kit overlay text parts (dialog / alert dialog / sheet titles, descriptions, actions, dropdown items) wrap string children in Text, they are not on the lint skip list yet
import { type Href, Link } from 'expo-router';
import {
    Bell,
    LogIn,
    LogOut,
    Settings,
    Trash2,
    User,
} from 'lucide-react-native';
import type { ReactNode } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { toast } from 'sonner-native';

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
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/shared/ui/dialog';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/shared/ui/dropdown-menu';
import { Icon } from '@/shared/ui/icon';
import { Input } from '@/shared/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/shared/ui/popover';
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/shared/ui/sheet';
import { Text } from '@/shared/ui/text';

function Section({ title, children }: { title: string; children: ReactNode }) {
    return (
        <View className="gap-3">
            <Text className="text-lg font-semibold">{title}</Text>
            {children}
        </View>
    );
}

// Copy of features/auth-sign-out/ui/sign-out-button.tsx on the web.
function SignOutContent() {
    return (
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
                <AlertDialogAction onPress={() => toast('Sign out pressed')}>
                    Sign out
                </AlertDialogAction>
            </AlertDialogFooter>
        </AlertDialogContent>
    );
}

function Dialogs() {
    return (
        <View className="gap-2">
            <Dialog>
                <DialogTrigger asChild>
                    <Button variant="outline" aria-label="Open dialog">
                        Default dialog
                    </Button>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Edit profile</DialogTitle>
                        <DialogDescription>
                            Make changes to your profile here. Click save when
                            you are done.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button variant="outline">Cancel</Button>
                        </DialogClose>
                        <Button>Save changes</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
            <Dialog>
                <DialogTrigger asChild>
                    <Button variant="outline" aria-label="Open capped dialog">
                        Capped dialog (suggest an edit)
                    </Button>
                </DialogTrigger>
                <DialogContent className="max-w-[500px] gap-6 rounded-2xl p-6">
                    <DialogHeader>
                        <DialogTitle>Suggest an edit</DialogTitle>
                        <DialogDescription>
                            Submit revisions or new data for fighter's page
                        </DialogDescription>
                    </DialogHeader>
                    <Button size="xl">Proceed</Button>
                </DialogContent>
            </Dialog>
            <Dialog>
                <DialogTrigger asChild>
                    <Button variant="outline" aria-label="Open input dialog">
                        Dialog with text input
                    </Button>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Your name</DialogTitle>
                    </DialogHeader>
                    <Input placeholder="Type here" aria-label="Name" />
                </DialogContent>
            </Dialog>
            <FullScreenDialog />
        </View>
    );
}

// The prediction modal's two cases (R66): a toast and a confirm dialog above
// a full-screen dialog.
function FullScreenDialog() {
    const insets = useSafeAreaInsets();

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="outline" aria-label="Open full-screen dialog">
                    Full-screen dialog
                </Button>
            </DialogTrigger>
            <DialogContent
                showCloseButton={false}
                className="h-full w-full max-w-full rounded-none border-0"
                style={{ paddingTop: insets.top + 24 }}
            >
                <DialogHeader>
                    <DialogTitle>Full-screen dialog</DialogTitle>
                </DialogHeader>
                <Button
                    variant="secondary"
                    aria-label="Toast in dialog"
                    onPress={() =>
                        toast.success('Prediction submitted! Good luck.')
                    }
                >
                    Fire a toast
                </Button>
                <AlertDialog>
                    <AlertDialogTrigger asChild>
                        <Button
                            variant="outline"
                            aria-label="Alert over dialog"
                        >
                            Open alert over this dialog
                        </Button>
                    </AlertDialogTrigger>
                    <SignOutContent />
                </AlertDialog>
                <DialogClose asChild>
                    <Button
                        variant="outline"
                        aria-label="Close full-screen dialog"
                    >
                        Close
                    </Button>
                </DialogClose>
            </DialogContent>
        </Dialog>
    );
}

const SHEET_LINKS = [
    { href: '/dev', label: 'Dev screens' },
    { href: '/dev/kit-2', label: 'Kit 2' },
    { href: '/dev/tokens', label: 'Tokens' },
] as const;

function MenuSheet() {
    return (
        <Sheet>
            <SheetTrigger asChild>
                <Button variant="outline" aria-label="Open sheet">
                    Left sheet
                </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-full max-w-[322px] p-6">
                <SheetHeader className="p-0">
                    <SheetTitle>Greyball</SheetTitle>
                </SheetHeader>
                <View className="mt-8 flex-col gap-6">
                    {SHEET_LINKS.map(link => (
                        <SheetClose asChild key={link.href}>
                            <Link href={link.href as Href} asChild>
                                <Pressable role="link">
                                    <Text className="text-fighter-text text-base font-medium">
                                        {link.label}
                                    </Text>
                                </Pressable>
                            </Link>
                        </SheetClose>
                    ))}
                </View>
                <SheetFooter className="mt-auto p-0">
                    <SheetClose asChild>
                        <Button variant="outline" shape="pill">
                            <Icon as={LogIn} />
                            Sign in
                        </Button>
                    </SheetClose>
                </SheetFooter>
            </SheetContent>
        </Sheet>
    );
}

function Popovers() {
    return (
        <View className="gap-2">
            <Popover>
                <PopoverTrigger asChild>
                    <Button variant="outline" aria-label="Open popover">
                        Popover, trigger width
                    </Button>
                </PopoverTrigger>
                <PopoverContent>
                    <Text>Same width as the button that opened it.</Text>
                </PopoverContent>
            </Popover>
            <View className="items-start">
                <Popover>
                    <PopoverTrigger asChild>
                        <Button
                            variant="outline"
                            aria-label="Open narrow popover"
                        >
                            Popover, own width
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent withTriggerWidth={false} align="start">
                        <Text>As wide as this text needs.</Text>
                    </PopoverContent>
                </Popover>
            </View>
        </View>
    );
}

function Dropdown() {
    return (
        <View className="items-end">
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="outline" aria-label="Open dropdown">
                        Dropdown menu
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="min-w-[180px]">
                    <DropdownMenuItem onPress={() => toast('Profile')}>
                        <Icon as={User} />
                        Profile
                    </DropdownMenuItem>
                    <DropdownMenuItem onPress={() => toast('Settings')}>
                        <Icon as={Settings} />
                        Settings
                    </DropdownMenuItem>
                    <DropdownMenuItem disabled>
                        <Icon as={Bell} />
                        Notifications (disabled)
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                        variant="destructive"
                        onPress={() => toast('Delete')}
                    >
                        <Icon as={Trash2} />
                        Delete
                    </DropdownMenuItem>
                    <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <DropdownMenuItem
                                closeOnPress={false}
                                aria-label="Sign out from dropdown"
                            >
                                <Icon as={LogOut} />
                                Sign out
                            </DropdownMenuItem>
                        </AlertDialogTrigger>
                        <SignOutContent />
                    </AlertDialog>
                </DropdownMenuContent>
            </DropdownMenu>
        </View>
    );
}

export default function Overlays() {
    return (
        <ScrollView
            className="bg-background flex-1"
            contentContainerClassName="gap-8 p-4 pt-safe pb-safe"
        >
            <Section title="Dialog">
                <Dialogs />
            </Section>
            <Section title="Alert dialog">
                <AlertDialog>
                    <AlertDialogTrigger asChild>
                        <Button
                            variant="outline"
                            aria-label="Open alert dialog"
                        >
                            Sign out
                        </Button>
                    </AlertDialogTrigger>
                    <SignOutContent />
                </AlertDialog>
            </Section>
            <Section title="Sheet">
                <MenuSheet />
            </Section>
            <Section title="Popover">
                <Popovers />
            </Section>
            <Section title="Dropdown menu">
                <Dropdown />
            </Section>
        </ScrollView>
    );
}
