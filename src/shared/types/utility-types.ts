export type ValueOf<T> = T[keyof T];

/** Union of values from a readonly array or tuple (e.g. `as const` lists). */
export type ArrayValues<T extends readonly unknown[]> = T[number];

export type NoneEmptyArray<T> = [T, ...T[]];

export type Brand<T, TBrand extends string> = T & { __brand: TBrand };
