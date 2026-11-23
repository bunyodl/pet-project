import {
    CalendarDays,
    CircleCheck,
    Crosshair,
    Crown,
    Flag,
    Flame,
    Lock,
    Medal,
    Star,
    Target,
    Timer,
    Trophy,
    User,
    Zap,
} from 'lucide-react-native';

const RARITIES = [
    'common',
    'rare',
    'epic',
    'legendary',
    'hidden',
    'locked',
] as const;

type Rarity = (typeof RARITIES)[number];

type RarityClasses = {
    box: string;
    ring: string;
    chip: string;
    icon: string;
};

const RARITY_CLASSES: Record<Rarity, RarityClasses> = {
    common: {
        box: 'bg-surface border-control-off',
        ring: 'border-control-off',
        chip: 'bg-control-off',
        icon: 'text-text-secondary',
    },
    rare: {
        box: 'bg-primary-tint border-primary',
        ring: 'border-primary',
        chip: 'bg-primary',
        icon: 'text-primary-text',
    },
    epic: {
        box: 'bg-[oklch(0.955_0.035_300)] border-[oklch(0.56_0.2_300)]',
        ring: 'border-[oklch(0.56_0.2_300)]',
        chip: 'bg-[oklch(0.56_0.2_300)]',
        icon: 'text-[oklch(0.45_0.19_300)]',
    },
    legendary: {
        box: 'bg-[oklch(0.965_0.05_88)] border-gold-border shadow-[0_0_0_3px_oklch(0.965_0.05_88),0_6px_18px_oklch(0.74_0.15_80/0.35)]',
        ring: 'border-gold-border',
        chip: 'bg-gold-border',
        icon: 'text-[oklch(0.47_0.11_70)]',
    },
    hidden: {
        box: 'bg-navy border-[oklch(0.35_0.08_268)]',
        ring: 'border-[oklch(0.35_0.08_268)]',
        chip: 'bg-[oklch(0.35_0.08_268)]',
        icon: 'text-[rgb(255_255_255/0.7)]',
    },
    locked: {
        box: 'bg-surface-subtle border-[oklch(0.9192_0.0013_286.37)]',
        ring: 'border-[oklch(0.9192_0.0013_286.37)]',
        chip: 'bg-[oklch(0.9192_0.0013_286.37)]',
        icon: 'text-text-disabled',
    },
};

const RINGLESS: readonly Rarity[] = ['common', 'locked'];
const SOLID_RING: readonly Rarity[] = ['epic', 'legendary'];

const BADGE_ICONS = {
    flame: Flame,
    target: Target,
    trophy: Trophy,
    crown: Crown,
    star: Star,
    calendar: CalendarDays,
    clock: Timer,
    user: User,
    crosshair: Crosshair,
    zap: Zap,
    flag: Flag,
    check: CircleCheck,
    medal: Medal,
    lock: Lock,
};

type BadgeIconName = keyof typeof BADGE_ICONS;

export type { BadgeIconName, Rarity };
export { BADGE_ICONS, RARITIES, RARITY_CLASSES, RINGLESS, SOLID_RING };
