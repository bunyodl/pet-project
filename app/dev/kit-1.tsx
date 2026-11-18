// biome-ignore-all lint/correctness/noReactNativeRawText: the kit wraps string children of Button, Badge, Typography, ... in Text, but biome.json cannot know that yet (orchestrator: add them to the rule skip list)
import { Bell, ChevronRight, Plus, Trophy } from 'lucide-react-native';
import { type ReactNode, useState } from 'react';
import { ScrollView, View } from 'react-native';

import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar';
import { Badge } from '@/shared/ui/badge';
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from '@/shared/ui/breadcrumb';
import { Button } from '@/shared/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import { Icon } from '@/shared/ui/icon';
import { Input } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';
import { Separator } from '@/shared/ui/separator';
import { Skeleton } from '@/shared/ui/skeleton';
import { Spinner } from '@/shared/ui/spinner';
import { Text } from '@/shared/ui/text';
import { Textarea } from '@/shared/ui/textarea';
import {
    TypographyH1,
    TypographyH2,
    TypographyH3,
    TypographyH4,
    TypographyH5,
    TypographyH6,
    TypographyP,
    TypographySmall,
    TypographySpan,
} from '@/shared/ui/typography';
import { Typography } from '@/shared/ui/typography-comp';

const VARIANTS = [
    'default',
    'destructive',
    'outline',
    'selectable',
    'secondary',
    'ghost',
    'text',
    'link',
    'muted',
] as const;

const BADGES = [
    'default',
    'secondary',
    'destructive',
    'outline',
    'inline',
    'success',
    'info',
    'error',
] as const;

const BROKEN_IMAGE = 'https://invalid.example/missing.png';
// A small inline PNG: the demo needs no network and no asset file.
const LOCAL_IMAGE =
    'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAACXBIWXMAABCcAAAQnAEmzTo0AAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAP+SURBVHgB1ZrPTxNBFMff21aspJKFEAMVTXvTSCIe5WK9oRfBg8YTJdEzP/wDhD+AX2ejlCPGKDe9ES54tCYmHrsJSevBSK0NVGxnnLdYs7Q77ezuIO3n4jq73b7v+zEzzCuCAlnOzUgJRjjCPQ48iRzigGCCTjgUxDszAJgBBtuxHtxU+Rg2u2kbvg/TnPEZ7Qa3xkLENBiwPngOLdlDUgFf9/k0q/L5UzC8HosBWxiKhtNuN10F5Ep8WcR0BtoKXIlFcbZhtH4gX+JrIs9T0IYIu9IXo6Ep55jh/A95vl2NJxAwdZQdzrG/CM+nhPFr0BHw2Vg0tEJXtoD8AY/zKt8Sl3HoDAq/fmMi0YuFoxRiMAmdYzxhdoWZPcnYEciVWBY6SwBhRyGcK1bG4QSM392rwG6hYl8PD3ZBT8QAzZiRMIyEGWJS96ufvfsOzz8Uj409udkDC3f6QCdVYOOGgXgdNLLxsdRgPEFjbuNBELbfIuePgCYoZZa2CtL7i+JescxAI3ESoG2v80p4v5b3bpDxmqNgakt/MnyxifdrkACdUdAmQMV4goxXfVYFLQLI+5Q+qlAUaJrVgRYBfjw6+/Yb6CCwAK/er7FjlWEnW4agBBYw+0buyZePLsDyRL/0/pKGWggkgDxInnTj6W0Txq52w8MbUXsVdv28higEEiDL40tm2BZQg65pzI2gUfAtYKPJolW/56GNnCyVgkbBtwCZ5yhlKHXqGU1EYOxKt6d3qeBLgMz7lCZzSfnOZOV+v+u2mqLgZyYjfAmQeczO9d6w9HNkvLM2nPhdnT0LaOb9ByJ9WkEz0mg80jDudz3xLEDm/ddTA6DKXJMoeN3oeRIg8z4VbrPUqYcK2m1toHd73W57EuDm/VaFK4Nqwa2gvW63lQXIvN+qcGXICtrrHz3KAmTeVylcGZRGwwNdDeNeoqAk4P2XfVfv02YtKPMuJxVkPH2nCiSg5QTslqtUuNcGuyAoshV6yFRKS/to0Wr1FH2JczPmt3BlLNztO+Ykej99pwIZg3G+rfLkC5EuNRGPRe76KVwZzt0rCVFdU4TtnzD/kyc52ifTLaHc/HHAtBrv5HP+EC6LdysfQyJOYHaPm2fPcDrcPe1emFesWNRIGHTGzjlfhQ5D2LxO/9qxOqwY1O3Qd1hz8lhG2EjThS2AoiA0LUCHQG3XWu/4X7VQz4l1QCqRjc6ecUObNVesiu44TkI7wvh6rCeUcg41zFf0QDtGgmyqN55wnXCHzodmRE+WGsoWnDb0IxDRViWb3G43/bEHtV9ZhaUQ8f93MYXhom+9ehg1VhKI0hkSQZFckY8zZEm7JcVFV+dkfm5j0dYmBMZmOQqZZobX+AN3xr1nX6IyBgAAAABJRU5ErkJggg==';

function Section({ title, children }: { title: string; children: ReactNode }) {
    return (
        <View className="gap-3">
            <Text className="text-lg font-semibold">{title}</Text>
            {children}
        </View>
    );
}

function Row({ children }: { children: ReactNode }) {
    return (
        <View className="flex-row flex-wrap items-center gap-2">
            {children}
        </View>
    );
}

function Caption({ children }: { children: string }) {
    return <Text className="text-muted-foreground text-xs">{children}</Text>;
}

function Buttons() {
    const [selected, setSelected] = useState(true);

    return (
        <>
            {VARIANTS.map(variant => (
                <View key={variant} className="gap-1">
                    <Caption>{variant}</Caption>
                    <Row>
                        <Button variant={variant}>Default</Button>
                        <Button variant={variant} size="sm">
                            Small
                        </Button>
                        <Button variant={variant} size="lg">
                            Large
                        </Button>
                        <Button variant={variant} size="xl">
                            XL
                        </Button>
                        <Button variant={variant} size="icon" aria-label="Add">
                            <Icon as={Plus} />
                        </Button>
                        <Button
                            variant={variant}
                            size="icon-sm"
                            aria-label="Add"
                        >
                            <Icon as={Plus} />
                        </Button>
                        <Button
                            variant={variant}
                            size="icon-lg"
                            aria-label="Add"
                        >
                            <Icon as={Plus} />
                        </Button>
                    </Row>
                    <Button variant={variant} size="2xl">
                        2xl
                    </Button>
                </View>
            ))}
            <Caption>shapes: default, pill, greyball (sm and default)</Caption>
            <Row>
                <Button variant="outline">Default</Button>
                <Button variant="outline" shape="pill">
                    Pill
                </Button>
                <Button shape="greyball">Greyball</Button>
                <Button size="sm" shape="greyball" variant="secondary">
                    Small greyball
                </Button>
            </Row>
            <Caption>selectable: tap to toggle selected</Caption>
            <Row>
                <Button
                    variant="selectable"
                    selected={selected}
                    onPress={() => setSelected(value => !value)}
                >
                    {selected ? 'Selected' : 'Not selected'}
                </Button>
                <Button variant="selectable" selected>
                    Selected
                </Button>
            </Row>
            <Caption>disabled, with icon, with spinner, long text</Caption>
            <Row>
                <Button disabled>Disabled</Button>
                <Button variant="outline" disabled>
                    Disabled
                </Button>
                <Button>
                    <Icon as={Plus} />
                    Add pick
                </Button>
                <Button variant="secondary">
                    <Spinner />
                    Saving
                </Button>
                <Button variant="outline" size="sm" hasIcon>
                    <Icon as={Bell} />
                    Alerts
                    <Icon as={ChevronRight} />
                </Button>
            </Row>
            <View className="w-48">
                <Button>
                    A very long button label that must be cut off, not wrapped
                </Button>
            </View>
        </>
    );
}

function Typographies() {
    return (
        <>
            <TypographyH1>H1 heading</TypographyH1>
            <TypographyH1 as="p">H1 style as paragraph</TypographyH1>
            <TypographyH2>H2 heading</TypographyH2>
            <TypographyH3>H3 heading</TypographyH3>
            <TypographyH4>H4 heading</TypographyH4>
            <TypographyH5>H5 heading</TypographyH5>
            <TypographyH6>H6 heading</TypographyH6>
            <TypographyP>
                Paragraph text that is long enough to wrap onto a second line of
                the screen, with a{' '}
                <TypographySpan className="font-semibold">
                    nested bold span
                </TypographySpan>{' '}
                inside it.
            </TypographyP>
            <TypographySmall>Small text</TypographySmall>
            <Typography variant="h4" as="h2">
                Typography component, h4 variant
            </Typography>
        </>
    );
}

function Badges() {
    return (
        <Row>
            {BADGES.map(variant => (
                <Badge key={variant} variant={variant}>
                    {variant}
                </Badge>
            ))}
            <Badge variant="success">
                <Icon as={Trophy} />
                +25 XP
            </Badge>
            <Badge variant="inline">
                <Icon as={Bell} />
                inline icon
            </Badge>
        </Row>
    );
}

function Fields() {
    return (
        <>
            <Label nativeID="demo-name">Label</Label>
            <Input aria-labelledby="demo-name" placeholder="Empty input" />
            <Input defaultValue="Filled input" />
            <Input defaultValue="Invalid input" aria-invalid />
            <Input defaultValue="Disabled input" disabled />
            <Textarea placeholder="Empty textarea" />
            <Textarea
                defaultValue={'Filled textarea\nwith\nseveral\nlines of text'}
            />
            <Textarea defaultValue="Invalid textarea" aria-invalid />
            <Textarea defaultValue="Disabled textarea" disabled />
        </>
    );
}

export default function Kit1Screen() {
    return (
        <ScrollView
            className="bg-background flex-1"
            contentContainerClassName="gap-8 px-4 py-8"
        >
            <Section title="Button">
                <Buttons />
            </Section>
            <Section title="Typography">
                <Typographies />
            </Section>
            <Section title="Card">
                <Card>
                    <CardHeader>
                        <CardTitle>Card title</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Text>Card content text.</Text>
                    </CardContent>
                </Card>
            </Section>
            <Section title="Badge">
                <Badges />
            </Section>
            <Section title="Separator">
                <Separator />
                <View className="h-8 flex-row items-center gap-3">
                    <Text>One</Text>
                    <Separator orientation="vertical" />
                    <Text>Two</Text>
                </View>
            </Section>
            <Section title="Skeleton and spinner">
                <Skeleton className="h-4 w-48" />
                <Skeleton className="size-12 rounded-full" />
                <Spinner />
            </Section>
            <Section title="Avatar">
                <Row>
                    <Avatar>
                        <AvatarImage src={LOCAL_IMAGE} alt="Local image" />
                        <AvatarFallback>LI</AvatarFallback>
                    </Avatar>
                    <Avatar>
                        <AvatarImage src={BROKEN_IMAGE} alt="Broken image" />
                        <AvatarFallback>BR</AvatarFallback>
                    </Avatar>
                    <Avatar>
                        <AvatarFallback
                            className="bg-primary"
                            textClassName="text-primary-foreground"
                        >
                            AB
                        </AvatarFallback>
                    </Avatar>
                </Row>
            </Section>
            <Section title="Input, textarea, label">
                <Fields />
            </Section>
            <Section title="Breadcrumb">
                <Breadcrumb>
                    <BreadcrumbList>
                        <BreadcrumbItem>
                            <BreadcrumbLink>Home</BreadcrumbLink>
                        </BreadcrumbItem>
                        <BreadcrumbSeparator />
                        <BreadcrumbItem>
                            <BreadcrumbPage>Account Settings</BreadcrumbPage>
                        </BreadcrumbItem>
                    </BreadcrumbList>
                </Breadcrumb>
            </Section>
        </ScrollView>
    );
}
