import type { UnitSystem } from '@/shared/lib/units/unit-system';

const CM_PER_INCH = 2.54;
const KG_PER_LB = 0.45359237;
const INCHES_PER_FOOT = 12;

const NUMBER = String.raw`(\d+(?:\.\d+)?)`;
const FEET_MARK = `(?:['′’]|ft\\b)`;
const INCH_MARK = `(?:["″”]|in\\b)`;
const FEET_AND_INCHES = new RegExp(
    `${NUMBER}\\s*${FEET_MARK}\\s*(?:${NUMBER}\\s*${INCH_MARK}?)?`,
    'i',
);
const INCHES = new RegExp(`${NUMBER}\\s*${INCH_MARK}`, 'i');
const CENTIMETRES = new RegExp(`${NUMBER}\\s*cm\\b`, 'i');
const POUNDS = new RegExp(`^\\s*${NUMBER}\\s*(?:lbs?|pounds?)?\\s*$`, 'i');

interface Length {
    inches: number;
    cm: number;
}

function parseInches(text: string): number | undefined {
    const feet = FEET_AND_INCHES.exec(text);
    if (feet) {
        return Number(feet[1]) * INCHES_PER_FOOT + Number(feet[2] ?? 0);
    }
    const inches = INCHES.exec(text);
    return inches ? Number(inches[1]) : undefined;
}

function parseLength(text: string): Length | null {
    const inches = parseInches(text);
    const cmMatch = CENTIMETRES.exec(text);
    const cm = cmMatch ? Number(cmMatch[1]) : undefined;
    if (inches === undefined && cm === undefined) {
        return null;
    }
    return {
        inches: inches ?? (cm ?? 0) / CM_PER_INCH,
        cm: cm ?? (inches ?? 0) * CM_PER_INCH,
    };
}

function parsePounds(value: number | string | null | undefined) {
    if (typeof value === 'number') {
        return Number.isFinite(value) && value > 0 ? value : undefined;
    }
    const match = value ? POUNDS.exec(value) : null;
    return match ? Number(match[1]) : undefined;
}

function oneDecimal(value: number): string {
    return String(Math.round(value * 10) / 10);
}

function hasText(text: string | null | undefined): text is string {
    return text !== null && text !== undefined && text.trim() !== '';
}

export function formatHeight(text: string | null | undefined, system: UnitSystem): string | null {
    if (!hasText(text)) {
        return null;
    }
    const length = parseLength(text);
    if (!length) {
        return text;
    }
    if (system === 'metric') {
        return `${Math.round(length.cm)} cm`;
    }
    const inches = Math.round(length.inches);
    const feet = Math.floor(inches / INCHES_PER_FOOT);
    return `${feet}′${inches % INCHES_PER_FOOT}″`;
}

export function formatReach(text: string | null | undefined, system: UnitSystem): string | null {
    if (!hasText(text)) {
        return null;
    }
    const length = parseLength(text);
    if (!length) {
        return text;
    }
    return system === 'metric' ? `${Math.round(length.cm)} cm` : `${oneDecimal(length.inches)}″`;
}

export function formatWeightClass(
    weightClass: string | null | undefined,
    lbs?: number | string | null,
): string | null {
    const name = hasText(weightClass) ? weightClass.trim() : undefined;
    const pounds = parsePounds(lbs);
    if (pounds === undefined) {
        return name ?? (typeof lbs === 'string' && hasText(lbs) ? lbs : null);
    }
    const limit = `${oneDecimal(pounds)} lb / ${Math.round(pounds * KG_PER_LB)} kg`;
    return name ? `${name} · ${limit}` : limit;
}
