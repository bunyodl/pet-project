import { type ReactNode, useState } from 'react';
import { ScrollView, View } from 'react-native';

import { Button } from '@/shared/ui/button';
import { Checkbox } from '@/shared/ui/checkbox';
import { OptionCard, OptionCardGroup } from '@/shared/ui/option-card';
import { OTPInput } from '@/shared/ui/otp-input';
import { SearchField } from '@/shared/ui/search-field';
import { Switch } from '@/shared/ui/switch';
import { Text } from '@/shared/ui/text';
import { TextField } from '@/shared/ui/text-field';

const REMIND = [
    { id: 'start', title: 'When it starts', subtitle: 'Prelims · 6:00 PM' },
    { id: '30', title: '30 minutes before', subtitle: '5:30 PM' },
    { id: 'main', title: 'When the main card starts', subtitle: '7:00 PM' },
];

function Section({ title, children }: { title: string; children: ReactNode }) {
    return (
        <View className="gap-3">
            <Text className="text-card-title text-foreground font-semibold">
                {title}
            </Text>
            {children}
        </View>
    );
}

function TextFields() {
    const [email, setEmail] = useState('alex@example.com');
    const [password, setPassword] = useState('hunter22');
    const [wrong, setWrong] = useState('alex@');
    const [shown, setShown] = useState(false);

    return (
        <View className="gap-4">
            <TextField
                label="Email"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
            />
            <TextField
                label="Password"
                help="8+ characters, one number"
                password
                value={password}
                onChangeText={setPassword}
            />
            <TextField
                label="Email"
                error="Enter a full address, like name@example.com"
                value={wrong}
                onChangeText={setWrong}
            />
            <TextField
                label="Email"
                invalid
                value={wrong}
                onChangeText={setWrong}
            />
            <TextField
                label="Password"
                labelAction={
                    <Text className="text-body-sm text-primary-text font-medium">
                        Forgot password?
                    </Text>
                }
                trailing={
                    <Button
                        variant="ghost"
                        shape="default"
                        className="h-11 px-3"
                        textClassName="text-body-sm text-primary-text font-medium"
                        onPress={() => setShown(value => !value)}
                    >
                        {shown ? 'Hide' : 'Show'}
                    </Button>
                }
                secureTextEntry={!shown}
                value={password}
                onChangeText={setPassword}
            />
            <TextField
                label="Display Name"
                placeholder="How fans see you"
                help="Shown on your profile"
                value=""
                onChangeText={() => {}}
            />
            <TextField
                label="Username"
                disabled
                value="alex"
                onChangeText={() => {}}
            />
            <SearchField
                placeholder="Search fighters, events"
                onPress={() => {}}
            />
        </View>
    );
}

function Codes() {
    const [typing, setTyping] = useState('48');
    const [wrong, setWrong] = useState('481902');

    return (
        <View className="gap-4">
            <OTPInput value={typing} onChangeText={setTyping} autoFocus />
            <OTPInput value="" onChangeText={() => {}} />
            <OTPInput
                value={wrong}
                onChangeText={setWrong}
                error="That code didn't match. Codes change every 30 seconds, so use the newest one."
            />
        </View>
    );
}

function Switches() {
    const [blind, setBlind] = useState(false);
    const [results, setResults] = useState(true);

    return (
        <View className="gap-2">
            <Switch
                label="Score Blind"
                checked={blind}
                onCheckedChange={setBlind}
            />
            <Switch
                label="Also send the results"
                caption="Shown once the event ends"
                checked={results}
                onCheckedChange={setResults}
            />
            <Switch
                label="Disabled on"
                checked
                disabled
                onCheckedChange={() => {}}
            />
            <Switch
                label="Disabled off"
                checked={false}
                disabled
                onCheckedChange={() => {}}
            />
            <Switch
                aria-label="Bare"
                checked={results}
                onCheckedChange={setResults}
            />
        </View>
    );
}

function Options() {
    const [picked, setPicked] = useState('30');

    return (
        <OptionCardGroup aria-label="Remind me">
            {REMIND.map(option => (
                <OptionCard
                    key={option.id}
                    title={option.title}
                    subtitle={option.subtitle}
                    selected={picked === option.id}
                    onSelect={() => setPicked(option.id)}
                />
            ))}
        </OptionCardGroup>
    );
}

function Checks() {
    const [saved, setSaved] = useState(false);
    const [trust, setTrust] = useState(true);
    const [agreed, setAgreed] = useState(false);

    return (
        <View className="gap-2">
            <Checkbox
                label="I've saved my backup codes"
                checked={saved}
                onCheckedChange={setSaved}
            />
            <Checkbox
                label="Trust this device for 30 days"
                checked={trust}
                onCheckedChange={setTrust}
            />
            <Checkbox
                label={
                    <Text>
                        I agree to the{' '}
                        <Text
                            role="link"
                            className="text-primary-text"
                            onPress={() => {}}
                        >
                            Terms of Service
                        </Text>
                    </Text>
                }
                checked={agreed}
                onCheckedChange={setAgreed}
            />
            <Button size="cta" disabled={!saved}>
                Continue
            </Button>
        </View>
    );
}

export default function KitForms() {
    return (
        <ScrollView
            className="bg-background flex-1"
            contentContainerClassName="gap-8 p-4 pt-safe pb-safe"
        >
            <Section title="Text field and search field">
                <TextFields />
            </Section>
            <Section title="One-time code">
                <Codes />
            </Section>
            <Section title="Switch">
                <Switches />
            </Section>
            <Section title="Option card">
                <Options />
            </Section>
            <Section title="Checkbox">
                <Checks />
            </Section>
        </ScrollView>
    );
}
