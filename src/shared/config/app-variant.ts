export const APP_VARIANTS = ['development', 'preview', 'production'] as const;

export type AppVariant = (typeof APP_VARIANTS)[number];
