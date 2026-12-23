// The "Never" list of docs/comments.md as code: which rule a comment breaks.
export const FIX =
    'Make the code say it: rename, named constant, helper, type or fixture test. Keep-list: docs/comments.md.';

export const HINTS = {
    'line-length': 'a comment line is 120 characters at most',
    'block-length': 'a comment block is 3 lines at most',
    'header-length': 'a file header is 1 or 2 lines',
    'task-id': 'a ticket id does not belong in code',
    'ruling-id': 'a ruling id does not belong in code',
    'web-prod': 'code never compares itself to web or prod',
    banner: 'no section banners',
    'jsdoc-tag': '@param, @returns, @example and @deprecated are never used',
    'barrel-comment': 'an index.ts holds exports only, plus a doc comment that defines the API',
    'type-file-comment': 'a *.type.ts or api/contracts file holds no comments',
    'commented-out-code': 'delete commented-out code',
};

const BANNER_WORD = /^\W*(API|Lib|Hooks|Types|UI)\W*$/i;
const BANNER_RULE = /^[-=\s]*[-=]{3,}[-=\s]*$|[-=]{3,}\s*\S.*\s*[-=]{3,}/;

function isBarrel(file) {
    return /(^|\/)index\.ts$/.test(file);
}

function isTypeFile(file) {
    return /\.type\.ts$/.test(file) || file.includes('/api/contracts/');
}

const isBanner = line => BANNER_WORD.test(line) || (line !== '' && BANNER_RULE.test(line));

const CONTENT_RULES = [
    ['task-id', ({ text }) => /GM-\d+/.test(text)],
    ['ruling-id', ({ text }) => /\bR\d{1,3}\b/.test(text)],
    ['web-prod', ({ words }) => /\b(web|prod)\b|reference\/web/i.test(words)],
    ['banner', ({ block }) => block.lines.some(({ text: line }) => isBanner(line))],
    ['jsdoc-tag', ({ text }) => /@(param|returns?|example|deprecated)\b/.test(text)],
    ['barrel-comment', ({ file, block }) => isBarrel(file) && !block.doc],
    ['type-file-comment', ({ file, block }) => isTypeFile(file) && !block.license],
    [
        'commented-out-code',
        ({ block }) =>
            block.form === 'line' && block.lines.some(({ text: line }) => /[;{}]$/.test(line)),
    ],
];

function lengthOffences(block) {
    const first = block.lines[0];
    return block.physical
        .filter(({ length }) => length > 120)
        .map(({ line, length }) => ({
            rule: 'line-length',
            line,
            text: `${length} characters: ${first?.text}`,
        }));
}

function sizeRule(block) {
    if (block.header && block.lines.length > 2) {
        return 'header-length';
    }
    if (!block.header && block.lines.length > 3) {
        return 'block-length';
    }
    return null;
}

function offencesOfBlock(file, block) {
    const found = lengthOffences(block);
    if (block.directive) {
        return found;
    }
    const text = block.lines.map(line => line.text).join(' / ');
    const context = { file, block, text, words: text.replace(/https?:\/\/\S+/g, '') };
    const size = sizeRule(block);
    const rules = [
        ...(size ? [size] : []),
        ...CONTENT_RULES.filter(([, breaks]) => breaks(context)).map(([rule]) => rule),
    ];
    return [...found, ...rules.map(rule => ({ rule, line: block.startLine, text }))];
}

/** Every rule the comment blocks of one file break: { rule, line, text }. */
export function findOffences(file, blocks) {
    return blocks.flatMap(block => offencesOfBlock(file, block));
}
