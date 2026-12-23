import CalendarDays from 'lucide-react-native/icons/calendar-days';
import CircleCheck from 'lucide-react-native/icons/circle-check';
import Crosshair from 'lucide-react-native/icons/crosshair';
import Crown from 'lucide-react-native/icons/crown';
import Flag from 'lucide-react-native/icons/flag';
import Flame from 'lucide-react-native/icons/flame';
import Lock from 'lucide-react-native/icons/lock';
import Medal from 'lucide-react-native/icons/medal';
import Star from 'lucide-react-native/icons/star';
import Target from 'lucide-react-native/icons/target';
import Timer from 'lucide-react-native/icons/timer';
import Trophy from 'lucide-react-native/icons/trophy';
import User from 'lucide-react-native/icons/user';
import Zap from 'lucide-react-native/icons/zap';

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
