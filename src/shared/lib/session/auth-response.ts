import type { AuthClientError } from '@/shared/lib/session/auth-types';

async function readJson(response: Response): Promise<unknown> {
    const text = await response.text();
    if (!text) return null;
    try {
        return JSON.parse(text) as unknown;
    } catch {
        return null;
    }
}

function asRecord(value: unknown): Record<string, unknown> {
    return typeof value === 'object' && value !== null
        ? (value as Record<string, unknown>)
        : {};
}

export async function readAuthResponse(
    response: Response,
): Promise<{ json: unknown; error: AuthClientError | null }> {
    const json = await readJson(response);
    if (response.ok) return { json, error: null };
    const body = asRecord(json);
    return {
        json,
        error: {
            status: response.status,
            code: typeof body.code === 'string' ? body.code : undefined,
            message:
                typeof body.message === 'string' ? body.message : undefined,
        },
    };
}
