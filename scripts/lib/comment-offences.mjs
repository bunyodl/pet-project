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
    'barrel-comment':
        'an index.ts holds exports only, plus a doc comment that defines the API',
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

function offencesOfBlock(file, block) {
    const found = [];
    const at = (rule, line, text) => found.push({ rule, line, text });
    const first = block.lines[0];
    const text = block.lines.map(line => line.text).join(' / ');
    const words = text.replace(/https?:\/\/\S+/g, '');
    const here = (rule, line = block.startLine) => at(rule, line, text);

    for (const { line, length } of block.physical) {
        if (length > 120) {
            at('line-length', line, `${length} characters: ${first?.text}`);
        }
    }
    if (block.directive) {
        return found;
    }
    if (block.header && block.lines.length > 2) {
        here('header-length');
    } else if (!block.header && block.lines.length > 3) {
        here('block-length');
    }
    if (/GM-\d+/.test(text)) {
        here('task-id');
    }
    if (/\bR\d{1,3}\b/.test(text)) {
        here('ruling-id');
    }
    if (/\b(web|prod)\b|reference\/web/i.test(words)) {
        here('web-prod');
    }
    if (
        block.lines.some(
            ({ text: line }) =>
                BANNER_WORD.test(line) ||
                (line !== '' && BANNER_RULE.test(line)),
        )
    ) {
        here('banner');
    }
    if (/@(param|returns?|example|deprecated)\b/.test(text)) {
        here('jsdoc-tag');
    }
    if (isBarrel(file) && !block.doc) {
        here('barrel-comment');
    }
    if (isTypeFile(file) && !block.license) {
        here('type-file-comment');
    }
    if (
        block.form === 'line' &&
        block.lines.some(({ text: line }) => /[;{}]$/.test(line))
    ) {
        here('commented-out-code');
    }
    return found;
}

/** Every rule the comment blocks of one file break: { rule, line, text }. */
export function findOffences(file, blocks) {
    return blocks.flatMap(block => offencesOfBlock(file, block));
}
