// Contrast of the kit's text and background token pairs, read from src/global.css.
// Run by hand: node scripts/a11y/contrast-report.mjs
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '../..');
const BODY_MIN = 4.5;
const LARGE_MIN = 3;

// Background `a/b`: token a over token b; `x/22`: token x at 22 % opacity.
const PAIRS = [
    {
        text: 'on-dark',
        background: 'primary',
        size: 'body',
        where: 'Button primary label (16 px semibold), Checkbox tick',
    },
    {
        text: 'on-dark',
        background: 'primary',
        size: 'body',
        where: 'Pill primary label (13 px semibold)',
    },
    {
        text: 'primary-foreground',
        background: 'primary',
        size: 'body',
        where: 'Badge primary (12 px)',
    },
    {
        text: 'on-dark',
        background: 'ink',
        size: 'body',
        where: 'Button ink, toast, offline banner, FilterChips active',
    },
    {
        text: 'ink',
        background: 'background',
        size: 'body',
        where: 'Button outline, Pill off on white, ResultRow, ScoreRow tie',
    },
    {
        text: 'ink',
        background: 'surface',
        size: 'body',
        where: 'Pill off label',
    },
    {
        text: 'primary-text',
        background: 'background',
        size: 'body',
        where: 'Button ghost, Pill outline, tab bar active, StatSplit',
    },
    {
        text: 'primary',
        background: 'background',
        size: 'body',
        where: 'Button link',
    },
    {
        text: 'navy',
        background: 'on-dark',
        size: 'body',
        where: 'Button white',
    },
    {
        text: 'on-dark',
        background: 'loss',
        size: 'body',
        where: 'Button danger',
    },
    {
        text: 'muted-foreground',
        background: 'muted',
        size: 'body',
        where: 'Button muted',
    },
    {
        text: 'foreground',
        background: 'background',
        size: 'body',
        where: 'kit Text default',
    },
    {
        text: 'text-secondary',
        background: 'background',
        size: 'body',
        where: 'secondary lines',
    },
    {
        text: 'text-muted',
        background: 'background',
        size: 'body',
        where: 'help text, tab bar idle, captions',
    },
    {
        text: 'text-muted',
        background: 'surface',
        size: 'body',
        where: 'SearchField placeholder, empty state',
    },
    {
        text: 'text-disabled',
        background: 'background',
        size: 'large',
        where: 'ScoreRow losing score (24 px display)',
    },
    {
        text: 'text-disabled',
        background: 'background',
        size: 'body',
        where: 'FanSplit idle side (caption)',
    },
    {
        text: 'text-disabled',
        background: 'surface',
        size: 'body',
        where: 'disabled Button / Pill label (exempt: inactive)',
    },
    {
        text: 'loss',
        background: 'background',
        size: 'body',
        where: 'form errors (13 px), ResultRow loss',
    },
    {
        text: 'loss',
        background: 'loss-bg',
        size: 'body',
        where: 'Tag loss, StatusTag cancelled, Banner error',
    },
    {
        text: 'win',
        background: 'win-bg',
        size: 'body',
        where: 'Tag win, StatusTag final',
    },
    {
        text: 'win',
        background: 'background',
        size: 'body',
        where: 'ResultRow win',
    },
    { text: 'win', background: 'win-soft', size: 'body', where: 'BonusChips' },
    {
        text: 'gold-text',
        background: 'gold-bg',
        size: 'body',
        where: 'Tag gold',
    },
    {
        text: 'gold-text',
        background: 'win-soft',
        size: 'body',
        where: 'BonusChips gold',
    },
    {
        text: 'primary-text',
        background: 'primary-soft/background',
        size: 'body',
        where: 'Tag blue, StatusTag upcoming',
    },
    {
        text: 'on-dark',
        background: 'live',
        size: 'body',
        where: 'Tag live (12 px bold caps)',
    },
    {
        text: 'foreground',
        background: 'loss-bg',
        size: 'body',
        where: 'Banner error body',
    },
    {
        text: 'foreground',
        background: 'gold-bg',
        size: 'body',
        where: 'Banner notice',
    },
    {
        text: 'destructive',
        background: 'background',
        size: 'body',
        where: 'FormMessage, DropdownMenu destructive item',
    },
    {
        text: 'on-dark',
        background: 'loss-toast',
        size: 'body',
        where: 'toast loss',
    },
    {
        text: 'primary-on-dark',
        background: 'ink',
        size: 'body',
        where: 'toast action',
    },
    {
        text: 'on-dark',
        background: 'navy',
        size: 'body',
        where: 'Countdown, DateTile, navy cards',
    },
    {
        text: 'on-dark-muted/navy',
        background: 'navy',
        size: 'body',
        where: 'Countdown captions, DateTile month',
    },
    {
        text: 'on-dark',
        background: 'on-dark-fill/navy',
        size: 'body',
        where: 'Countdown cell number',
    },
    {
        text: 'on-dark-muted/navy',
        background: 'on-dark-fill/navy',
        size: 'body',
        where: 'Countdown cell label (11 px)',
    },
    {
        text: 'on-dark',
        background: 'primary/22/navy',
        size: 'large',
        where: 'Countdown "Starts in N min" (22 px display)',
    },
    {
        text: 'primary',
        background: 'primary-tint',
        size: 'body',
        where: 'Avatar initials',
    },
    {
        text: 'foreground',
        background: 'primary-wash/background',
        size: 'body',
        where: 'OptionCard selected',
    },
];

function readTokens() {
    const css = fs.readFileSync(path.join(root, 'src/global.css'), 'utf8');
    const tokens = {};
    for (const [, name, value] of css.matchAll(
        /--color-([\w-]+):\s*([^;]+);/g,
    )) {
        tokens[name] = value.trim();
    }
    return tokens;
}

function oklchToLinear(l, c, h) {
    const a = c * Math.cos((h * Math.PI) / 180);
    const b = c * Math.sin((h * Math.PI) / 180);
    const lms = [
        l + 0.3963377774 * a + 0.2158037573 * b,
        l - 0.1055613458 * a - 0.0638541728 * b,
        l - 0.0894841775 * a - 1.291485548 * b,
    ].map(v => v ** 3);
    return [
        4.0767416621 * lms[0] - 3.3077115913 * lms[1] + 0.2309699292 * lms[2],
        -1.2684380046 * lms[0] + 2.6097574011 * lms[1] - 0.3413193965 * lms[2],
        -0.0041960863 * lms[0] - 0.7034186147 * lms[1] + 1.707614701 * lms[2],
    ].map(v => Math.min(1, Math.max(0, v)));
}

const toLinear = v => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const toGamma = v =>
    v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055;

function parseColour(value) {
    const oklch = value.match(
        /^oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)\s*\)$/,
    );
    if (oklch) {
        const l = Number(oklch[1]) / (oklch[2] ? 100 : 1);
        const linear = oklchToLinear(l, Number(oklch[3]), Number(oklch[4]));
        return { rgb: linear.map(toGamma), alpha: 1 };
    }
    const hex = value.match(/^#([\da-f]{6})$/i);
    if (hex) {
        const n = Number.parseInt(hex[1], 16);
        return {
            rgb: [n >> 16, (n >> 8) & 255, n & 255].map(v => v / 255),
            alpha: 1,
        };
    }
    const rgb = value.match(
        /^rgb\(\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)\s*(?:\/\s*([\d.]+))?\s*\)$/,
    );
    if (rgb) {
        return {
            rgb: [rgb[1], rgb[2], rgb[3]].map(v => Number(v) / 255),
            alpha: rgb[4] === undefined ? 1 : Number(rgb[4]),
        };
    }
    throw new Error(`Cannot read colour "${value}"`);
}

const over = (top, base) =>
    top.rgb.map((v, i) => v * top.alpha + base[i] * (1 - top.alpha));

function resolve(spec, tokens) {
    const parts = spec.split('/');
    let base = [1, 1, 1];
    const layers = [];
    for (let i = 0; i < parts.length; i++) {
        const value = tokens[parts[i]];
        if (value === undefined)
            throw new Error(`No --color-${parts[i]} in src/global.css`);
        const colour = parseColour(value);
        if (/^\d+$/.test(parts[i + 1] ?? '')) {
            colour.alpha *= Number(parts[i + 1]) / 100;
            i++;
        }
        layers.push(colour);
    }
    for (const layer of layers.reverse()) base = over(layer, base);
    return base;
}

function luminance(rgb) {
    const [r, g, b] = rgb.map(toLinear);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function ratio(a, b) {
    const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
}

const tokens = readTokens();
const rows = PAIRS.map(({ text, background, size, where }) => {
    const value = ratio(resolve(text, tokens), resolve(background, tokens));
    const min = size === 'large' ? LARGE_MIN : BODY_MIN;
    return { text, background, size, where, value, pass: value >= min };
});

console.log('| Text | Background | Size | Ratio | Result | Where |');
console.log('|---|---|---|---|---|---|');
for (const row of rows) {
    console.log(
        `| ${row.text} | ${row.background} | ${row.size} | ${row.value.toFixed(2)} : 1 | ${row.pass ? 'ok' : 'LOW'} | ${row.where} |`,
    );
}
const low = rows.filter(row => !row.pass);
console.log(
    `\n${rows.length} pairs, ${low.length} under ${BODY_MIN} : 1 body / ${LARGE_MIN} : 1 large.`,
);
