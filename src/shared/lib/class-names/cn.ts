import { type ClassValue, clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// The kit's type styles are font sizes, not colours: without them `text-title`
// and `text-text-muted` would cancel each other.
const TYPE_STYLES = [
    'display',
    'title',
    'page-title',
    'heading',
    'section',
    'card-title',
    'label-caps',
    'body-lg',
    'body',
    'body-sm',
    'caption',
    'micro',
    'tab-label',
    'number-hero',
    'number-xl',
    'number-lg',
    'number-split',
    'number-md',
    'number-cell',
    'number-sm',
];

// In src/global.css every weight utility names a font face, so the extra
// faces must conflict with them: the last font class decides the face.
const twMerge = extendTailwindMerge({
    extend: {
        theme: { text: TYPE_STYLES },
        classGroups: {
            'font-weight': [{ font: ['bold-italic', 'manrope', 'display'] }],
        },
    },
});

export function cn(...inputs: ClassValue[]): string {
    return twMerge(clsx(inputs));
}
