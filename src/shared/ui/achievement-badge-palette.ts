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

const RARITIES = ['common', 'rare', 'epic', 'legendary', 'hidden', 'locked'] as const;

type Rarity = (typeof RARITIES)[number];

interface RarityClasses {
    box: string;
    ring: string;
    chip: string;
    icon: string;
}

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
        box: 'bg-epic-bg border-epic',
        ring: 'border-epic',
        chip: 'bg-epic',
        icon: 'text-epic-text',
    },
    legendary: {
        box: 'bg-legendary-bg border-gold-border shadow-legendary',
        ring: 'border-gold-border',
        chip: 'bg-gold-border',
        icon: 'text-legendary-text',
    },
    hidden: {
        box: 'bg-navy border-navy-border',
        ring: 'border-navy-border',
        chip: 'bg-navy-border',
        icon: 'text-on-dark-soft',
    },
    locked: {
        box: 'bg-surface-subtle border-border',
        ring: 'border-border',
        chip: 'bg-border',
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
