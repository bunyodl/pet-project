import { createContext } from 'react';

type TabsVariant = 'underline' | 'segment' | 'track';

const TabsVariantContext = createContext<TabsVariant>('underline');

const listClassNames = {
    underline: 'border-border gap-6 self-stretch border-b',
    segment: 'gap-[5px] self-stretch',
    track: 'bg-surface rounded-lg gap-1 self-stretch p-1',
};

const triggerClassNames = {
    underline:
        'data-[state=active]:border-primary -mb-px h-12 gap-1.5 border-b-2 border-transparent',
    segment:
        'data-[state=active]:bg-foreground data-[state=active]:border-foreground border-border bg-background h-9 flex-1 rounded-pill border px-2',
    track: 'data-[state=active]:bg-background data-[state=active]:shadow-card h-10 flex-1 rounded-[11px] gap-1.5',
};

const triggerTextClassNames = {
    underline:
        'text-body text-text-muted data-[state=active]:text-foreground font-medium data-[state=active]:font-semibold',
    segment:
        'text-caption text-foreground data-[state=active]:text-on-dark font-semibold',
    track: 'text-body-sm text-text-muted data-[state=active]:text-foreground font-medium data-[state=active]:font-semibold',
};

export type { TabsVariant };
export {
    listClassNames,
    TabsVariantContext,
    triggerClassNames,
    triggerTextClassNames,
};
