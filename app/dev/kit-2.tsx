import { Portal } from '@rn-primitives/portal';
import { CircleAlert } from 'lucide-react-native';
import { type ReactNode, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { toast } from 'sonner-native';

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/shared/ui/accordion';
import { Alert, AlertDescription, AlertTitle } from '@/shared/ui/alert';
import { Button } from '@/shared/ui/button';
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from '@/shared/ui/collapsible';
import { Progress } from '@/shared/ui/progress';
import { Switch } from '@/shared/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/ui/tabs';
import { Text } from '@/shared/ui/text';

const TAB_STYLES = [
    { name: 'default', list: '', trigger: '', text: '' },
    {
        name: 'search tabs',
        list: 'border-line-1 bg-surface-3 h-auto w-full justify-between gap-2 self-auto rounded-lg border p-2',
        trigger: 'data-[state=active]:bg-background rounded-lg p-2',
        text: 'data-[state=active]:text-foreground',
    },
    {
        name: 'events hub modes',
        list: 'border-border bg-muted h-14 w-full gap-4 rounded-lg border p-3',
        trigger:
            'py-4.75 max-w-[250px] rounded-md data-[state=active]:shadow-sm',
        text: 'data-[state=inactive]:text-muted-foreground text-base font-medium',
    },
    {
        name: 'region pills',
        list: 'bg-background h-auto justify-start gap-3 p-0',
        trigger: 'border-border h-10 flex-none rounded-full border px-4',
        text: 'text-sm font-semibold',
    },
    {
        name: 'underline',
        list: 'ml-3 h-auto w-full justify-start gap-4 rounded-none bg-transparent p-0',
        trigger:
            'data-[state=active]:border-primary data-[state=inactive]:border-transparent flex-none rounded-none border-0 border-b-2 bg-transparent px-1 py-0 pb-3 data-[state=active]:bg-transparent',
        text: 'data-[state=active]:text-primary data-[state=inactive]:text-muted-foreground text-base font-semibold',
    },
];

function Section({ title, children }: { title: string; children: ReactNode }) {
    return (
        <View className="gap-3">
            <Text className="text-lg font-semibold">{title}</Text>
            {children}
        </View>
    );
}

function TabBars() {
    return TAB_STYLES.map(style => (
        <View key={style.name} className="gap-1">
            <Text className="text-muted-foreground text-xs">{style.name}</Text>
            <Tabs defaultValue="one">
                <TabsList className={style.list}>
                    {['one', 'two', 'three'].map(value => (
                        <TabsTrigger
                            key={value}
                            value={value}
                            className={style.trigger}
                            textClassName={style.text}
                        >
                            {`Tab ${value}`}
                        </TabsTrigger>
                    ))}
                </TabsList>
                <TabsContent value="one">
                    <Text>Content one</Text>
                </TabsContent>
                <TabsContent value="two">
                    <Text>Content two</Text>
                </TabsContent>
                <TabsContent value="three">
                    <Text>Content three</Text>
                </TabsContent>
            </Tabs>
        </View>
    ));
}

function TrackTabs() {
    return (
        <Tabs defaultValue="live" variant="track">
            <TabsList>
                <TabsTrigger value="upcoming" className="flex-1">
                    Upcoming
                </TabsTrigger>
                <TabsTrigger value="live" className="flex-1" live>
                    Live
                </TabsTrigger>
                <TabsTrigger value="past" className="flex-1">
                    Past
                </TabsTrigger>
            </TabsList>
        </Tabs>
    );
}

function Switches() {
    const [on, setOn] = useState(true);
    const [off, setOff] = useState(false);

    return (
        <View className="flex-row items-center gap-4">
            <Switch checked={on} onCheckedChange={setOn} aria-label="On" />
            <Switch checked={off} onCheckedChange={setOff} aria-label="Off" />
            <Switch checked disabled onCheckedChange={setOn} />
            <Switch checked={false} disabled onCheckedChange={setOff} />
        </View>
    );
}

function Toasts() {
    const [portalOpen, setPortalOpen] = useState(false);

    return (
        <View className="gap-2">
            <Button onPress={() => toast.success('Profile updated')}>
                Success toast
            </Button>
            <Button
                variant="outline"
                onPress={() =>
                    toast.error(
                        'Failed to save profile picture. Please try again.',
                    )
                }
            >
                Error toast
            </Button>
            <Button
                variant="secondary"
                aria-label="Toast over portal"
                onPress={() => {
                    setPortalOpen(true);
                    toast.success('Profile updated');
                }}
            >
                Toast over portal
            </Button>
            {portalOpen ? (
                <Portal name="toast-demo">
                    <View className="bg-foreground/50 absolute inset-0 items-center justify-center">
                        <Button
                            variant="secondary"
                            onPress={() => setPortalOpen(false)}
                        >
                            Close portal view
                        </Button>
                    </View>
                </Portal>
            ) : null}
        </View>
    );
}

export default function Kit2() {
    return (
        <ScrollView
            className="bg-background flex-1"
            contentContainerClassName="gap-8 p-4 pt-safe pb-safe"
        >
            <Section title="Tabs">
                <TabBars />
            </Section>
            <Section title="Tabs (track, live dot)">
                <TrackTabs />
            </Section>
            <Section title="Accordion (multiple)">
                <Accordion type="multiple" defaultValue={['a']}>
                    <AccordionItem value="a">
                        <AccordionTrigger>First question</AccordionTrigger>
                        <AccordionContent>
                            <Text>The first answer, open at start.</Text>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="b">
                        <AccordionTrigger>Second question</AccordionTrigger>
                        <AccordionContent>
                            The second answer is plain text.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </Section>
            <Section title="Collapsible">
                <Collapsible>
                    <CollapsibleTrigger asChild>
                        <Button variant="outline">Toggle</Button>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                        <Text>Shown while open.</Text>
                    </CollapsibleContent>
                </Collapsible>
            </Section>
            <Section title="Switch (on, off, disabled)">
                <Switches />
            </Section>
            <Section title="Progress (0, 40, 100)">
                <Progress value={0} />
                <Progress value={40} />
                <Progress value={100} />
            </Section>
            <Section title="Alert">
                <Alert icon={CircleAlert}>
                    <AlertTitle>Default with icon</AlertTitle>
                    <AlertDescription>Muted description.</AlertDescription>
                </Alert>
                <Alert variant="destructive">
                    <AlertTitle>Destructive</AlertTitle>
                    <AlertDescription>Something went wrong.</AlertDescription>
                </Alert>
                <Alert variant="error">
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>
                        Same look as destructive.
                    </AlertDescription>
                </Alert>
                <Alert variant="success">
                    <AlertTitle>Success</AlertTitle>
                    <AlertDescription>All saved.</AlertDescription>
                </Alert>
            </Section>
            <Section title="Toasts">
                <Toasts />
            </Section>
        </ScrollView>
    );
}
