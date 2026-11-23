export const FIGURE_VIEWBOX = '0 0 120 200';
export const FIGURE_SIZE = { width: 90, height: 150 };

export const HEAD = { cx: 60, cy: 28, r: 14 };
export const TORSO = 'M44 46 Q58 38 74 45 L82 98 Q62 106 44 99 Z';
export const TRUNKS = 'M43 97 L83 96 L87 124 L64 119 L42 126 Z';

export const LIMBS = [
    { d: 'M48 52 L58 72 L72 50', width: 12 },
    { d: 'M72 55 L92 66 L101 52', width: 12 },
    { d: 'M72 120 L90 158 L98 196', width: 16 },
    { d: 'M54 120 L44 158 L28 194', width: 16 },
] as const;

export const GLOVES = [
    { cx: 74, cy: 47, r: 9.5 },
    { cx: 104, cy: 49, r: 10.5 },
] as const;
