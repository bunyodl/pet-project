import { LogOut, Trash2 } from 'lucide-react-native';
import { type ReactNode, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
    AlertDialog,
    AlertDialogContent,
    AlertDialogTrigger,
} from '@/shared/ui/alert-dialog';
import {
    AlertDialogAction,
    AlertDialogCancel,
} from '@/shared/ui/alert-dialog-buttons';
import {
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogIcon,
    AlertDialogTitle,
} from '@/shared/ui/alert-dialog-sections';
import { BottomSheet } from '@/shared/ui/bottom-sheet';
import { Button } from '@/shared/ui/button';
import { FilterChips } from '@/shared/ui/filter-chips';
import { Input } from '@/shared/ui/input';
import { ScreenHeader } from '@/shared/ui/screen-header';
import { Tabs, TabsList, TabsTrigger } from '@/shared/ui/tabs';
import { Text } from '@/shared/ui/text';

const CHIPS = [
    { value: 'all', label: 'All' },
    { value: 'mma', label: 'MMA' },
    { value: 'boxing', label: 'Boxing' },
    { value: 'muay-thai', label: 'Muay Thai' },
    { value: 'near-me', label: 'Near Me' },
    { value: 'kickboxing', label: 'Kickboxing' },
    { value: 'bjj', label: 'Jiu-Jitsu' },
] as const;

function Section({ title, children }: { title: string; children: ReactNode }) {
    return (
        <View className="gap-3 px-4">
            <Text className="text-label-caps text-text-muted font-semibold uppercase">
                {title}
            </Text>
            {children}
        </View>
    );
}

function TabsDemo() {
    return (
        <Section title="Tabs">
            <Tabs defaultValue="live">
                <TabsList>
                    <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
                    <TabsTrigger value="live" live>
                        Live
                    </TabsTrigger>
                    <TabsTrigger value="past">Past</TabsTrigger>
                </TabsList>
            </Tabs>
            <Tabs defaultValue="card">
                <TabsList>
                    <TabsTrigger value="card">Fight Card</TabsTrigger>
                    <TabsTrigger value="details">Details</TabsTrigger>
                    <TabsTrigger value="results">Results</TabsTrigger>
                </TabsList>
            </Tabs>
            <Tabs defaultValue="overview" variant="segment">
                <TabsList>
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="after">Live vs After</TabsTrigger>
                    <TabsTrigger value="cards">Fan Cards</TabsTrigger>
                </TabsList>
            </Tabs>
        </Section>
    );
}

function ChipsDemo() {
    const [value, setValue] = useState<(typeof CHIPS)[number]['value']>('all');
    const [last, setLast] = useState<(typeof CHIPS)[number]['value']>('bjj');

    return (
        <View className="gap-3">
            <View className="px-4">
                <Text className="text-label-caps text-text-muted font-semibold uppercase">
                    Filter chips
                </Text>
            </View>
            <FilterChips
                options={CHIPS}
                value={value}
                onValueChange={setValue}
            />
            <FilterChips options={CHIPS} value={last} onValueChange={setLast} />
            <View className="h-40 flex-row gap-3 px-4">
                <View className="bg-surface flex-1 gap-2 p-2">
                    <FilterChips
                        options={CHIPS}
                        value={value}
                        onValueChange={setValue}
                        className="-mx-4"
                    />
                </View>
                <View className="bg-surface flex-1 p-2" />
            </View>
        </View>
    );
}

function HeadersDemo() {
    return (
        <View className="gap-2 px-4">
            <ScreenHeader
                onBack={() => undefined}
                backLabel="Security"
                step="Step 2 of 3"
            />
            <ScreenHeader onBack={() => undefined} title="Fighters" />
        </View>
    );
}

function SheetsDemo() {
    const [remind, setRemind] = useState(false);
    const [form, setForm] = useState(false);

    return (
        <Section title="Bottom sheet">
            <Button
                variant="outline"
                aria-label="Open sheet"
                onPress={() => setRemind(true)}
            >
                Open Sheet
            </Button>
            <Button
                variant="outline"
                aria-label="Open form sheet"
                onPress={() => setForm(true)}
            >
                Open Form Sheet
            </Button>
            <BottomSheet
                open={remind}
                onOpenChange={setRemind}
                title="Remind Me"
                subtitle="Gut Check 42 · Sat, Dec 5"
                cta={
                    <Button size="cta" onPress={() => setRemind(false)}>
                        Set Reminder
                    </Button>
                }
            >
                <View className="border-primary bg-primary-wash min-h-[60px] justify-center rounded-lg border-2 px-4">
                    <Text className="text-body font-semibold">
                        30 minutes before
                    </Text>
                    <Text className="text-caption text-text-muted">
                        5:30 PM
                    </Text>
                </View>
            </BottomSheet>
            <BottomSheet
                open={form}
                onOpenChange={setForm}
                title="Add a Note"
                subtitle="Only you can see it"
                showClose
                cta={
                    <Button size="cta" onPress={() => setForm(false)}>
                        Save Note
                    </Button>
                }
            >
                <Input placeholder="Write a note" />
            </BottomSheet>
        </Section>
    );
}

function DialogDemo() {
    return (
        <Section title="Confirm dialog">
            <AlertDialog>
                <AlertDialogTrigger asChild>
                    <Button variant="outline" aria-label="Open confirm dialog">
                        Open Confirm Dialog
                    </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Clear 42 MB?</AlertDialogTitle>
                        <AlertDialogDescription>
                            Saved pages are removed from this phone. Your
                            account, picks and saved events stay safe online.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction>Clear</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
            <AlertDialog>
                <AlertDialogTrigger asChild>
                    <Button
                        variant="outline"
                        aria-label="Open designed confirm dialog"
                    >
                        Open Designed Dialog
                    </Button>
                </AlertDialogTrigger>
                <AlertDialogContent variant="designed">
                    <AlertDialogHeader>
                        <AlertDialogIcon as={LogOut} />
                        <AlertDialogTitle>Sign Out?</AlertDialogTitle>
                        <AlertDialogDescription>
                            Your follows and saved events stay in your account.
                            You can keep browsing as a guest.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogAction>Sign Out</AlertDialogAction>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
            <AlertDialog>
                <AlertDialogTrigger asChild>
                    <Button
                        variant="outline"
                        aria-label="Open designed destructive dialog"
                    >
                        Open Designed Destructive
                    </Button>
                </AlertDialogTrigger>
                <AlertDialogContent variant="designed" destructive>
                    <AlertDialogHeader>
                        <AlertDialogIcon as={Trash2} />
                        <AlertDialogTitle>
                            Delete Your Account?
                        </AlertDialogTitle>
                        <AlertDialogDescription>
                            This permanently removes your profile, follows,
                            saved events and reminders. It can't be undone.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogAction>Delete Account</AlertDialogAction>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </Section>
    );
}

export default function KitOverlaysNav() {
    const insets = useSafeAreaInsets();

    return (
        <ScrollView
            className="bg-background flex-1"
            contentContainerClassName="gap-6"
            contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
        >
            <HeadersDemo />
            <TabsDemo />
            <ChipsDemo />
            <SheetsDemo />
            <DialogDemo />
        </ScrollView>
    );
}
