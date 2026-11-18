// Production response schemas as strict draft-07 JSON Schema, ported from
// GM-008a's reference/api/tools/prepare-validation.mjs. `nullable` becomes a
// null type, components become definitions, and every object that lists
// properties gets additionalProperties: false, so a field the production
// document does not describe is reported.

const DROP = new Set([
    'example',
    'examples',
    'xml',
    'externalDocs',
    'deprecated',
    'readOnly',
    'writeOnly',
    'discriminator',
    'nullable',
]);

function convert(node) {
    if (Array.isArray(node)) {
        return node.map(convert);
    }
    if (!node || typeof node !== 'object') {
        return node;
    }
    const out = {};
    for (const [key, value] of Object.entries(node)) {
        if (DROP.has(key)) {
            continue;
        }
        // Property names are data, not keywords: never drop one.
        out[key] =
            key === 'properties'
                ? Object.fromEntries(
                      Object.entries(value).map(([name, schema]) => [
                          name,
                          convert(schema),
                      ]),
                  )
                : convert(value);
    }
    if (typeof out.$ref === 'string') {
        out.$ref = out.$ref.replace('#/components/schemas/', '#/definitions/');
    }
    if (out.properties && out.additionalProperties === undefined) {
        out.additionalProperties = false;
    }
    if (node.nullable === true) {
        return addNull(out);
    }
    return out;
}

function addNull(schema) {
    if (schema.$ref || schema.allOf || schema.anyOf || schema.oneOf) {
        return { anyOf: [schema, { type: 'null' }] };
    }
    if (typeof schema.type === 'string') {
        schema.type = [schema.type, 'null'];
    } else if (Array.isArray(schema.type) && !schema.type.includes('null')) {
        schema.type.push('null');
    }
    if (schema.enum && !schema.enum.includes(null)) {
        schema.enum.push(null);
    }
    return schema;
}

/**
 * @param {any} spec the production OpenAPI document
 * @param {unknown} schema an OpenAPI schema object from that document
 * @returns {Record<string, unknown>} a self-contained draft-07 schema
 */
export function toStrictJsonSchema(spec, schema) {
    const definitions = Object.fromEntries(
        Object.entries(spec.components?.schemas ?? {}).map(([name, s]) => [
            name,
            convert(s),
        ]),
    );
    return {
        $schema: 'http://json-schema.org/draft-07/schema#',
        ...convert(schema),
        definitions,
    };
}

/**
 * The JSON schema of an operation's first 2xx response, or null when the
 * document gives it none.
 * @param {any} spec
 * @param {{ method: string, path: string }} operation
 */
export function successResponseSchema(spec, { method, path }) {
    const responses = spec.paths?.[path]?.[method]?.responses ?? {};
    for (const [status, response] of Object.entries(responses)) {
        const schema = response?.content?.['application/json']?.schema;
        if (/^2\d\d$/.test(status) && schema) {
            return schema;
        }
    }
    return null;
}
