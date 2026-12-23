import ts from 'typescript';

import { read } from './architecture';

const PASCAL_CASE = /^[A-Z]\w*[a-z]\w*$/;

function containsJsx(node: ts.Node): boolean {
    if (ts.isJsxElement(node) || ts.isJsxSelfClosingElement(node) || ts.isJsxFragment(node)) {
        return true;
    }
    return ts.forEachChild(node, containsJsx) ?? false;
}

function functionIn(expression: ts.Expression): ts.Node | undefined {
    if (ts.isArrowFunction(expression) || ts.isFunctionExpression(expression)) {
        return expression;
    }
    if (
        ts.isParenthesizedExpression(expression) ||
        ts.isAsExpression(expression) ||
        ts.isSatisfiesExpression(expression)
    ) {
        return functionIn(expression.expression);
    }
    if (ts.isCallExpression(expression)) {
        for (const argument of expression.arguments) {
            const found = functionIn(argument);
            if (found) {
                return found;
            }
        }
    }
    return undefined;
}

function isComponentStatement(statement: ts.Statement): boolean {
    if (ts.isFunctionDeclaration(statement)) {
        const name = statement.name?.text ?? '';
        return PASCAL_CASE.test(name) && containsJsx(statement);
    }
    if (!ts.isVariableStatement(statement)) {
        return false;
    }
    return statement.declarationList.declarations.some(declaration => {
        if (!ts.isIdentifier(declaration.name)) {
            return false;
        }
        if (!PASCAL_CASE.test(declaration.name.text)) {
            return false;
        }
        const fn = declaration.initializer && functionIn(declaration.initializer);
        return fn !== undefined && containsJsx(fn);
    });
}

export function countComponents(file: string): number {
    const source = ts.createSourceFile(
        file,
        read(file),
        ts.ScriptTarget.Latest,
        true,
        ts.ScriptKind.TSX,
    );
    return source.statements.filter(isComponentStatement).length;
}
