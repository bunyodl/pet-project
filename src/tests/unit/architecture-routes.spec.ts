/**
 * @jest-environment node
 */
/// <reference types="node" />
import fs from 'node:fs';
import path from 'node:path';

import * as ts from 'typescript';

import { read, repoRoot } from '../helpers/architecture';
import { appFiles } from '../helpers/call-sites';

const fix = 'take the href from routes.* in src/shared/config/routes.ts';
const exempt = [
    'src/shared/config/routes.ts',
    'src/shared/config/route-gates/',
    'src/shared/lib/dev-routes.ts',
    'src/shared/lib/session/auth-',
    'app/dev/',
];
const isEndpointFile = (file: string) => file.includes('/api/');

function routeSegments(dir: string): string[] {
    return fs
        .readdirSync(path.join(repoRoot, dir), { withFileTypes: true })
        .flatMap(entry => {
            if (/^\(.+\)$/.test(entry.name)) {
                return routeSegments(`${dir}/${entry.name}`);
            }
            const name = entry.name.replace(/\.tsx?$/, '');
            return /^[+_[]/.test(name) ? [] : [name];
        });
}

const segments = new Set(routeSegments('app'));

function isRoutePath(text: string): boolean {
    const segment = /^\/([^/?#]+)/.exec(text)?.[1];
    return segment !== undefined && segments.has(segment);
}

function rawRoutes(file: string): string[] {
    const source = ts.createSourceFile(
        file,
        read(file),
        ts.ScriptTarget.Latest,
        true,
        file.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
    );
    const found: string[] = [];
    const at = (node: ts.Node) =>
        source.getLineAndCharacterOfPosition(node.getStart()).line + 1;
    const visit = (node: ts.Node) => {
        if (
            (ts.isStringLiteral(node) ||
                ts.isNoSubstitutionTemplateLiteral(node)) &&
            !ts.isImportDeclaration(node.parent) &&
            !ts.isExportDeclaration(node.parent) &&
            isRoutePath(node.text)
        ) {
            found.push(`${file}:${at(node)} '${node.text}'`);
        }
        if (ts.isTemplateExpression(node) && isRoutePath(node.head.text)) {
            found.push(`${file}:${at(node)} \`${node.head.text}...\``);
        }
        if (
            ts.isAsExpression(node) &&
            ts.isTypeReferenceNode(node.type) &&
            node.type.typeName.getText(source) === 'Href'
        ) {
            found.push(`${file}:${at(node)} as Href`);
        }
        ts.forEachChild(node, visit);
    };
    visit(source);
    return found;
}

describe('architecture routes', () => {
    it('takes every href from routes.*', () => {
        const offenders = appFiles
            .filter(
                file =>
                    !isEndpointFile(file) &&
                    !exempt.some(prefix => file.startsWith(prefix)),
            )
            .flatMap(rawRoutes)
            .map(item => `${item}: ${fix}`);
        expect(offenders).toEqual([]);
    });
});
