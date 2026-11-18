// Production API types from an OpenAPI document, with openapi-typescript's
// default options: the same output as its CLI.
import openapiTS, { astToString, COMMENT_HEADER } from 'openapi-typescript';

/**
 * @param {unknown} spec an OpenAPI document (not modified)
 * @returns {Promise<string>} the .d.ts source, LF line endings
 */
export async function generateTypes(spec) {
    const ast = await openapiTS(structuredClone(spec), { silent: true });
    return normaliseLineEndings(`${COMMENT_HEADER}${astToString(ast)}`);
}

/** @param {string} text */
export const normaliseLineEndings = text => text.replace(/\r\n?/g, '\n');

/** @param {any} spec */
export function countSpec(spec) {
    const methods = [
        'get',
        'put',
        'post',
        'delete',
        'options',
        'head',
        'patch',
        'trace',
    ];
    const operations = Object.values(spec.paths ?? {}).reduce(
        (sum, item) => sum + methods.filter(method => item?.[method]).length,
        0,
    );
    return {
        operations,
        schemas: Object.keys(spec.components?.schemas ?? {}).length,
    };
}
