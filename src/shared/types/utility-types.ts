export type ValueOf<T> = T[keyof T];

export type ArrayValues<T extends readonly unknown[]> = T[number];

export type NoneEmptyArray<T> = [T, ...T[]];

export type Brand<T, TBrand extends string> = T & { __brand: TBrand };
