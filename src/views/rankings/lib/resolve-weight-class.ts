import {
    DEFAULT_WEIGHT_CLASS,
    WEIGHT_CLASSES,
    type WeightClass,
} from '../config/rankings-config';

export function resolveWeightClass(
    param: string | string[] | undefined,
): WeightClass {
    const value = (Array.isArray(param) ? param[0] : param)?.toLowerCase();
    return (
        WEIGHT_CLASSES.find(
            weightClass => weightClass.toLowerCase() === value,
        ) ?? DEFAULT_WEIGHT_CLASS
    );
}
