import { type ReactNode, useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';

// Every class is written out in full: Tailwind compiles only the class names
// it finds literally in the source.
const COLORS = [
    'bg-background',
    'bg-foreground',
    'bg-card',
    'bg-card-foreground',
    'bg-popover',
    'bg-popover-foreground',
    'bg-primary',
    'bg-primary-foreground',
    'bg-secondary',
    'bg-secondary-foreground',
    'bg-muted',
    'bg-muted-foreground',
    'bg-subtle',
    'bg-subtle-foreground',
    'bg-success',
    'bg-success-foreground',
    'bg-tertiary',
    'bg-dust',
    'bg-dust-foreground',
    'bg-accent',
    'bg-accent-foreground',
    'bg-destructive',
    'bg-destructive-foreground',
    'bg-border',
    'bg-input',
    'bg-ring',
    'bg-chart-1',
    'bg-chart-2',
    'bg-chart-3',
    'bg-chart-4',
    'bg-chart-5',
    'bg-sidebar',
    'bg-sidebar-foreground',
    'bg-sidebar-primary',
    'bg-sidebar-primary-foreground',
    'bg-sidebar-accent',
    'bg-sidebar-accent-foreground',
    'bg-sidebar-border',
    'bg-sidebar-ring',
    'bg-fighter-lost',
    'bg-fighter-won',
    'bg-fighter-draw',
    'bg-fighter-no-contest',
    'bg-result-win',
    'bg-result-no-contest',
    'bg-result-draw',
    'bg-fighter-nickname',
    'bg-fighter-text',
    'bg-avatar-fallback-bg',
    'bg-cancelled-text',
    'bg-cancelled-fight-text',
    'bg-cancelled-reason',
    'bg-cancelled-border',
    'bg-date-badge-border',
    'bg-date-badge-text',
    'bg-date-badge-content-bg',
    'bg-scheduled-fight-bg',
    'bg-scheduled-fight-divider',
    'bg-fighter-winner-bg',
    'bg-surface',
    'bg-surface-foreground',
    'bg-ink',
    'bg-ink-foreground',
    'bg-prediction-select-border',
    'bg-prediction-select-bg',
    'bg-prediction-banner-success',
    'bg-prediction-banner-success-foreground',
    'bg-prediction-banner-success-glow',
    'bg-prediction-banner-error',
    'bg-prediction-banner-error-foreground',
    'bg-prediction-banner-error-glow',
    'bg-prediction-pill-success-bg',
    'bg-prediction-pill-warning-bg',
    'bg-prediction-pill-danger-bg',
    'bg-community-fighter-card-bg',
    'bg-community-fighter-card-border',
    'bg-community-fighter-meta',
    'bg-community-vs-text',
    'bg-community-avatar-bg',
    'bg-insights-bar-muted',
    'bg-community-neutral-bg',
    'bg-community-option-border',
    'bg-community-option-border-soft',
    'bg-community-option-track',
    'bg-community-option-track-soft',
    'bg-community-option-highlight-bg',
    'bg-community-option-highlight-bg-soft',
    'bg-community-option-highlight-track',
    'bg-community-option-highlight-track-soft',
    'bg-community-option-muted-text',
    'bg-community-option-muted-fill',
    'bg-community-chip',
    'bg-community-result',
    'bg-community-result-bg',
    'bg-community-result-track',
    'bg-community-pick-wrong',
    'bg-community-pick-wrong-bg',
    'bg-community-pick-wrong-track',
    'bg-community-empty-icon-bg',
    'bg-community-empty-accent',
    'bg-community-empty-dot',
    'bg-community-empty-title',
    'bg-community-empty-text',
    'bg-community-empty-text-soft',
    'bg-community-empty-skeleton-bg',
    'bg-community-empty-skeleton',
    'bg-community-empty-caption',
    'bg-prediction-readonly-bg',
    'bg-prediction-readonly-border',
    'bg-prediction-readonly-foreground',
    'bg-badge-success-from',
    'bg-badge-success-to',
    'bg-badge-success-glow',
    'bg-badge-error',
    'bg-badge-error-glow',
    'bg-badge-glow-foreground',
    'bg-badge-glow-border',
    'bg-surface-1',
    'bg-surface-2',
    'bg-surface-3',
    'bg-surface-4',
    'bg-surface-5',
    'bg-surface-6',
    'bg-surface-7',
    'bg-surface-8',
    'bg-surface-9',
    'bg-surface-10',
    'bg-surface-11',
    'bg-surface-12',
    'bg-surface-13',
    'bg-surface-14',
    'bg-line-1',
    'bg-line-2',
    'bg-line-3',
    'bg-line-4',
    'bg-line-5',
    'bg-tone-1',
    'bg-tone-2',
    'bg-tone-3',
    'bg-tone-4',
    'bg-tone-5',
    'bg-tone-6',
    'bg-tone-7',
    'bg-tone-8',
    'bg-tone-9',
    'bg-warning',
    'bg-success-strong',
    'bg-destructive-strong',
    'bg-icon-muted',
];

const KIT_COLORS = [
    'bg-background',
    'bg-ink',
    'bg-primary',
    'bg-primary-text',
    'bg-primary-on-dark',
    'bg-primary-soft',
    'bg-primary-wash',
    'bg-primary-tint',
    'bg-primary-tint-border',
    'bg-navy',
    'bg-surface',
    'bg-surface-subtle',
    'bg-border',
    'bg-divider',
    'bg-text-secondary',
    'bg-text-muted',
    'bg-text-disabled',
    'bg-icon-muted',
    'bg-control-off',
    'bg-switch-off',
    'bg-win',
    'bg-win-bg',
    'bg-win-soft',
    'bg-loss',
    'bg-loss-bg',
    'bg-loss-toast',
    'bg-live',
    'bg-gold-text',
    'bg-gold-bg',
    'bg-gold-border',
    'bg-gold-bright',
    'bg-scrim',
    'bg-on-dark',
    'bg-on-dark-muted',
    'bg-on-dark-fill',
    'bg-on-dark-track',
];

const KIT_TYPE = [
    'text-display font-bold',
    'text-title font-bold',
    'text-page-title font-semibold',
    'text-section font-semibold',
    'text-card-title font-semibold',
    'text-label-caps font-semibold uppercase',
    'text-body-lg font-normal',
    'text-body font-normal',
    'text-body-sm font-normal',
    'text-caption font-normal',
    'text-micro font-semibold',
    'text-tab-label font-semibold',
    'text-number-hero font-display',
    'text-number-xl font-display',
    'text-number-lg font-display',
    'text-number-split font-display',
    'text-number-md font-display',
    'text-number-cell font-display',
    'text-number-sm font-display',
];

const KIT_RADII = [
    'rounded-xs',
    'rounded-sm',
    'rounded-md',
    'rounded-lg',
    'rounded-xl',
    'rounded-2xl',
    'rounded-pill',
    'greyball-hero-border',
    'greyball-tile-border',
];

const KIT_SHADOWS = [
    'shadow-card',
    'shadow-toast',
    'shadow-sheet',
    'shadow-dialog',
    'shadow-knob',
    'shadow-focus',
    'shadow-selected',
];

const RADII = [
    'rounded',
    'rounded-sm',
    'rounded-md',
    'rounded-lg',
    'rounded-xl',
    'rounded-2xl',
    'rounded-full',
    'greyball-border',
    'rounded-none greyball-border',
];

const SHADOWS = [
    'shadow-xs',
    'shadow-sm',
    'shadow-md',
    'shadow-lg',
    'shadow-[0px_1px_2px_0px_var(--shadow-soft)]',
    'your-pick-glow',
    'prediction-banner-success-glow',
    'prediction-banner-error-glow',
];

const OPACITY = [
    'bg-primary/90',
    'bg-primary/10',
    'bg-foreground/50',
    'bg-destructive/10',
    'bg-success/80',
];

const WIDTH_VARIANTS = [
    'xs:bg-primary',
    'min-[350px]:bg-primary',
    'max-md:bg-primary',
];

const FONTS = [
    'font-normal',
    'font-medium',
    'font-semibold',
    'font-bold',
    'font-bold-italic',
    'font-manrope',
    'font-display',
];

const TYPE_RAMP = [
    'text-xs',
    'text-sm',
    'text-base',
    'text-lg',
    'text-xl',
    'text-2xl leading-[1.2]',
    'text-base leading-none',
    'text-base leading-normal',
    'text-base leading-relaxed',
    'text-base leading-[1.6]',
    'text-sm tracking-[0.32px]',
    'text-[13px] tracking-[0.02em]',
    'text-destructive/90',
];

const LONG_TEXT =
    'Fight week starts on Monday with open workouts, the press conference ' +
    'on Thursday and the weigh-ins on Friday morning before the main card.';

// Recorded in the proof table: native support of these is checked there.
const MISC = [
    'size-10 bg-primary',
    'flex-row gap-2',
    'aspect-square w-10 bg-primary',
    'inset-0',
    '-translate-y-1/2',
    'z-10',
    'hover:bg-primary',
    'group-hover:bg-primary',
    'peer-checked:bg-primary',
    'has-[:checked]:bg-primary',
    '[&_svg]:size-4',
    'before:content-["x"]',
    'after:content-["x"]',
    'animate-spin',
    'transition-colors',
    'backdrop-blur-sm',
    'grid',
    'whitespace-nowrap',
    'select-none',
];

function Section({ title, children }: { title: string; children: ReactNode }) {
    return (
        <View className="gap-2">
            <Text className="text-foreground text-lg font-semibold">
                {title}
            </Text>
            {children}
        </View>
    );
}

function Caption({ label }: { label: string }) {
    return <Text className="text-tone-5 text-xs font-normal">{label}</Text>;
}

export default function TokensScreen() {
    const [active, setActive] = useState(false);
    const state = active ? 'active' : 'inactive';

    return (
        <ScrollView
            className="bg-background flex-1"
            contentContainerClassName="gap-8 px-4 pt-safe"
        >
            <Section title="Colours">
                <View className="flex-row flex-wrap gap-3">
                    {COLORS.map(name => (
                        <View key={name} className="w-24 gap-1">
                            <View
                                className={`border-line-3 h-10 rounded-md border ${name}`}
                            />
                            <Caption label={name} />
                        </View>
                    ))}
                </View>
            </Section>
            <Section title="Kit colours">
                <View className="flex-row flex-wrap gap-3">
                    {KIT_COLORS.map(name => (
                        <View key={name} className="w-24 gap-1">
                            <View
                                className={`border-border h-10 rounded-md border ${name}`}
                            />
                            <Caption label={name} />
                        </View>
                    ))}
                </View>
            </Section>
            <Section title="Kit type styles">
                {KIT_TYPE.map(name => (
                    <View key={name} className="gap-1">
                        <Caption label={name} />
                        <Text className={cn('text-ink', name)}>
                            Gut Check 42 214
                        </Text>
                    </View>
                ))}
            </Section>
            <Section title="Kit radii">
                <View className="flex-row flex-wrap gap-3">
                    {KIT_RADII.map(name => (
                        <View key={name} className="w-24 gap-1">
                            <View className={`bg-primary h-16 ${name}`} />
                            <Caption label={name} />
                        </View>
                    ))}
                </View>
            </Section>
            <Section title="Kit shadows">
                <View className="flex-row flex-wrap gap-6">
                    {KIT_SHADOWS.map(name => (
                        <View key={name} className="w-36 gap-2">
                            <View
                                className={`bg-background h-16 rounded-lg ${name}`}
                            />
                            <Caption label={name} />
                        </View>
                    ))}
                </View>
            </Section>
            <Section title="Opacity modifiers">
                {OPACITY.map(name => (
                    <View key={name} className="gap-1">
                        <View className={`h-10 ${name}`} />
                        <Caption label={name} />
                    </View>
                ))}
            </Section>
            <Section title="Radius and greyball-border">
                <View className="flex-row flex-wrap gap-3">
                    {RADII.map(name => (
                        <View key={name} className="w-24 gap-1">
                            <View className={`bg-primary h-16 ${name}`} />
                            <Caption label={name} />
                        </View>
                    ))}
                </View>
            </Section>
            <Section title="Shadows and glows">
                <View className="flex-row flex-wrap gap-6">
                    {SHADOWS.map(name => (
                        <View key={name} className="w-36 gap-2">
                            <View
                                className={`bg-card h-16 rounded-md ${name}`}
                            />
                            <Caption label={name} />
                        </View>
                    ))}
                </View>
            </Section>
            <Section title="Badges">
                <View className="flex-row gap-4">
                    {['badge-success', 'badge-error'].map(name => (
                        <View key={name} className="items-start gap-1">
                            <View className={`px-2 py-0.5 ${name}`}>
                                <Text className="text-badge-glow-foreground text-xs font-bold">
                                    +25 XP
                                </Text>
                            </View>
                            <Caption label={name} />
                        </View>
                    ))}
                </View>
            </Section>
            <Section title="Default border colour">
                <View className="h-10 border" />
                <Caption label="border (no colour class)" />
                <View className="h-10 border-b" />
                <Caption label="border-b" />
                <View className="border-primary h-10 border" />
                <Caption label="border border-primary" />
            </Section>
            <Section title="Type ramp">
                {FONTS.map(font => (
                    <View key={font} className="gap-1">
                        <Caption label={font} />
                        {TYPE_RAMP.map(size => (
                            <Text
                                key={size}
                                className={cn('text-foreground', font, size)}
                            >
                                {size}
                            </Text>
                        ))}
                        <Text className={`text-foreground ${font} truncate`}>
                            truncate: {LONG_TEXT}
                        </Text>
                        <Text
                            className={`text-foreground ${font} line-clamp-1`}
                        >
                            line-clamp-1: {LONG_TEXT}
                        </Text>
                        <Text
                            className={`text-foreground ${font} line-clamp-2`}
                        >
                            line-clamp-2: {LONG_TEXT} {LONG_TEXT}
                        </Text>
                    </View>
                ))}
            </Section>
            <Section title="States">
                {[false, true].map(disabled => (
                    <Pressable
                        key={String(disabled)}
                        accessibilityRole="button"
                        accessibilityLabel={disabled ? 'Disabled' : 'Enabled'}
                        disabled={disabled}
                        className="bg-primary active:bg-primary/90 items-center rounded-md py-2 disabled:opacity-50"
                    >
                        <Text className="text-primary-foreground font-medium">
                            {disabled ? 'disabled' : 'active:bg-primary/90'}
                        </Text>
                    </Pressable>
                ))}
                <Caption label="active:bg-primary/90 disabled:opacity-50" />
                <TextInput
                    accessibilityLabel="Focus test"
                    placeholder="focus:border-ring"
                    className="border-input text-foreground focus:border-ring h-10 rounded-md border px-3 font-normal"
                />
                <Caption label="border-input focus:border-ring" />
                <Pressable
                    accessibilityRole="switch"
                    accessibilityLabel="Toggle data-state"
                    accessibilityState={{ checked: active }}
                    onPress={() => setActive(value => !value)}
                >
                    <View
                        data-state={state}
                        className="bg-muted data-[state=active]:bg-primary rounded-md p-3"
                    >
                        <Text
                            data-state={state}
                            className="text-foreground data-[state=active]:text-primary-foreground font-normal"
                        >
                            data-state={state} (tap)
                        </Text>
                    </View>
                </Pressable>
            </Section>
            <Section title="Width variants">
                {WIDTH_VARIANTS.map(name => (
                    <View key={name} className="gap-1">
                        <View className={`bg-muted h-10 ${name}`} />
                        <Caption label={name} />
                    </View>
                ))}
            </Section>
            <Section title="Layout and ignored classes">
                {MISC.map(name => (
                    <View key={name} className="gap-1">
                        <View className={cn('bg-surface-3 h-6', name)} />
                        <Caption label={name} />
                    </View>
                ))}
            </Section>
            <View className="bg-primary pb-safe">
                <Text className="text-primary-foreground p-2 font-medium">
                    pb-safe bar
                </Text>
            </View>
        </ScrollView>
    );
}
