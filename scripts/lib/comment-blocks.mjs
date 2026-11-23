// Finds the comments of one TypeScript file with the compiler's own parser,
// so strings, regexes, JSX text and URLs are never mistaken for comments.
import ts from 'typescript';

const DIRECTIVE =
    /^(biome-ignore|@ts-(ignore|expect-error|nocheck|check)|eslint-|prettier-ignore|istanbul|c8 |@jest-|<reference|<amd)/;
const DELIMITERS = new Set(['/*', '/**', '*/']);

function rangesOf(source, text) {
    const leaves = [];
    const visit = node => {
        const children = node.getChildren(source);
        if (children.length === 0) {
            leaves.push(node);
        }
        children.forEach(visit);
    };
    visit(source);

    const found = new Map();
    const add = ranges => {
        for (const range of ranges ?? []) {
            found.set(range.pos, range);
        }
    };
    const isJsxText = node =>
        node?.kind === ts.SyntaxKind.JsxText ||
        node?.kind === ts.SyntaxKind.JsxTextAllWhiteSpaces;
    leaves.forEach((leaf, index) => {
        if (!isJsxText(leaf)) {
            add(ts.getLeadingCommentRanges(text, leaf.pos));
        }
        if (!isJsxText(leaf) && !isJsxText(leaves[index + 1])) {
            add(ts.getTrailingCommentRanges(text, leaf.end));
        }
    });
    return [...found.values()].sort((a, b) => a.pos - b.pos);
}

function contentLines(raw, firstLine, form) {
    if (form === 'line') {
        return [{ line: firstLine, text: raw.replace(/^\/\/+\s?/, '').trim() }];
    }
    const lines = [];
    raw.split('\n').forEach((physical, index) => {
        const trimmed = physical.trim();
        if (DELIMITERS.has(trimmed)) {
            return;
        }
        const text = trimmed
            .replace(/^\/\*+\s?/, '')
            .replace(/\s*\*+\/$/, '')
            .replace(/^\*\s?/, '')
            .trim();
        lines.push({ line: firstLine + index, text });
    });
    while (lines.length > 0 && lines[0].text === '') {
        lines.shift();
    }
    while (lines.length > 0 && lines[lines.length - 1].text === '') {
        lines.pop();
    }
    return lines;
}

function toComment(range, text, source, sourceLines) {
    const raw = text.slice(range.pos, range.end);
    const form =
        range.kind === ts.SyntaxKind.SingleLineCommentTrivia ? 'line' : 'block';
    const lineOf = pos => source.getLineAndCharacterOfPosition(pos).line + 1;
    const startLine = lineOf(range.pos);
    const endLine = lineOf(Math.max(range.pos, range.end - 1));
    const lines = contentLines(raw, startLine, form);
    const first = lines[0]?.text ?? '';
    const lineStart =
        range.pos - source.getLineAndCharacterOfPosition(range.pos).character;
    return {
        form,
        startLine,
        endLine,
        lines,
        doc: raw.startsWith('/**'),
        standalone: text.slice(lineStart, range.pos).trim() === '',
        directive: DIRECTIVE.test(first),
        license: /SPDX|copyright|license/i.test(first),
        link: /https?:\/\//.test(raw),
        physical: Array.from({ length: endLine - startLine + 1 }, (_, i) => ({
            line: startLine + i,
            length: sourceLines[startLine - 1 + i].trimEnd().length,
        })),
    };
}

function merge(comments) {
    const blocks = [];
    for (const comment of comments) {
        const last = blocks[blocks.length - 1];
        const joins =
            last &&
            last.form === 'line' &&
            comment.form === 'line' &&
            last.standalone &&
            comment.standalone &&
            !last.directive &&
            !comment.directive &&
            comment.startLine === last.endLine + 1;
        if (joins) {
            last.endLine = comment.endLine;
            last.lines.push(...comment.lines);
            last.physical.push(...comment.physical);
            last.link ||= comment.link;
            last.license ||= comment.license;
        } else {
            blocks.push(comment);
        }
    }
    return blocks;
}

/**
 * One entry per comment block: `//` lines on adjacent lines are one block, a
 * `/* *\/` comment is one block. `lines` are the content lines (delimiters
 * dropped), `physical` the source lines the block spans with their lengths.
 */
export function listComments(fileName, text) {
    const scriptKind = fileName.endsWith('x')
        ? ts.ScriptKind.TSX
        : ts.ScriptKind.TS;
    const source = ts.createSourceFile(
        fileName,
        text,
        ts.ScriptTarget.Latest,
        true,
        scriptKind,
    );
    const sourceLines = text.split('\n');
    const blocks = merge(
        rangesOf(source, text).map(range =>
            toComment(range, text, source, sourceLines),
        ),
    );
    const firstCodeLine = sourceLines.findIndex(line => line.trim() !== '') + 1;
    const first = blocks[0];
    if (
        first &&
        first.startLine === firstCodeLine &&
        first.standalone &&
        !first.directive &&
        !first.license &&
        (sourceLines[first.endLine] ?? '').trim() === ''
    ) {
        first.header = true;
    }
    return blocks;
}

/** Comments that count against a file's budget. */
export function countsForBudget(block) {
    return !block.directive && !block.license && !block.link;
}
