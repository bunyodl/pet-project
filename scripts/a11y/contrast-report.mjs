// Contrast of the kit's text and background token pairs, read from src/global.css.
// Run by hand: node scripts/a11y/contrast-report.mjs
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '../..');
const BODY_MIN = 4.5;
const LARGE_MIN = 3;

// [text token, background token, size, where]; size `large` is 24 px, or 18.66 px bold and up.
// A background `a/b` is token a drawn over token b; `x/22` is token x at 22 % opacity.
const PAIRS = [
    [
        'on-dark',
        'primary',
        'body',
        'Button primary label (16 px semibold), Checkbox tick',
    ],
    ['on-dark', 'primary', 'body', 'Pill primary label (13 px semibold)'],
    ['primary-foreground', 'primary', 'body', 'Badge primary (12 px)'],
    [
        'on-dark',
        'ink',
        'body',
        'Button ink, toast, offline banner, FilterChips active',
    ],
    [
        'ink',
        'background',
        'body',
        'Button outline, Pill off on white, ResultRow, ScoreRow tie',
    ],
    ['ink', 'surface', 'body', 'Pill off label'],
    [
        'primary-text',
        'background',
        'body',
        'Button ghost, Pill outline, tab bar active, StatSplit',
    ],
    ['primary', 'background', 'body', 'Button link'],
    ['navy', 'on-dark', 'body', 'Button white'],
    ['on-dark', 'loss', 'body', 'Button danger'],
    ['muted-foreground', 'muted', 'body', 'Button muted'],
    ['foreground', 'background', 'body', 'kit Text default'],
    ['text-secondary', 'background', 'body', 'secondary lines'],
    ['text-muted', 'background', 'body', 'help text, tab bar idle, captions'],
    ['text-muted', 'surface', 'body', 'SearchField placeholder, empty state'],
    [
        'text-disabled',
        'background',
        'large',
        'ScoreRow losing score (24 px display)',
    ],
    ['text-disabled', 'background', 'body', 'FanSplit idle side (caption)'],
    [
        'text-disabled',
        'surface',
        'body',
        'disabled Button / Pill label (exempt: inactive)',
    ],
    ['loss', 'background', 'body', 'form errors (13 px), ResultRow loss'],
    ['loss', 'loss-bg', 'body', 'Tag loss, StatusTag cancelled, Banner error'],
    ['win', 'win-bg', 'body', 'Tag win, StatusTag final'],
    ['win', 'background', 'body', 'ResultRow win'],
    ['win', 'win-soft', 'body', 'BonusChips'],
    ['gold-text', 'gold-bg', 'body', 'Tag gold'],
    ['gold-text', 'win-soft', 'body', 'BonusChips gold'],
    [
        'primary-text',
        'primary-soft/background',
        'body',
        'Tag blue, StatusTag upcoming',
    ],
    ['on-dark', 'live', 'body', 'Tag live (12 px bold caps)'],
    ['foreground', 'loss-bg', 'body', 'Banner error body'],
    ['foreground', 'gold-bg', 'body', 'Banner notice'],
    [
        'destructive',
        'background',
        'body',
        'FormMessage, DropdownMenu destructive item',
    ],
    ['on-dark', 'loss-toast', 'body', 'toast loss'],
    ['primary-on-dark', 'ink', 'body', 'toast action'],
    ['on-dark', 'navy', 'body', 'Countdown, DateTile, navy cards'],
    [
        'on-dark-muted/navy',
        'navy',
        'body',
        'Countdown captions, DateTile month',
    ],
    ['on-dark', 'on-dark-fill/navy', 'body', 'Countdown cell number'],
    [
        'on-dark-muted/navy',
        'on-dark-fill/navy',
        'body',
        'Countdown cell label (11 px)',
    ],
    [
        'on-dark',
        'primary/22/navy',
        'large',
        'Countdown "Starts in N min" (22 px display)',
    ],
    ['primary', 'primary-tint', 'body', 'Avatar initials'],
    ['foreground', 'primary-wash/background', 'body', 'OptionCard selected'],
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

// Returns { rgb: gamma sRGB 0..1, alpha }.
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

// `a/b/c`: a over b over c; a number part is the opacity of the token before it.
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
const rows = PAIRS.map(([text, background, size, where]) => {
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
