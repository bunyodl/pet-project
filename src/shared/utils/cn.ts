import { type ClassValue, clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// In src/global.css every weight utility names a font face, so the two extra
// faces must conflict with them: the last font class decides the face.
const twMerge = extendTailwindMerge({
    extend: {
        classGroups: {
            'font-weight': [{ font: ['bold-italic', 'manrope'] }],
        },
    },
});

export function cn(...inputs: ClassValue[]): string {
    return twMerge(clsx(inputs));
}
