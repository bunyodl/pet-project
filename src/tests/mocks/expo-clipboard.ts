// In-memory clipboard: jest-expo only stubs the native side with empty
// functions, so a copied value could never be pasted back in a test.
let text = '';

export const isPasteButtonAvailable = false;

export async function setStringAsync(value: string): Promise<boolean> {
    text = value;
    return true;
}

export async function getStringAsync(): Promise<string> {
    return text;
}

export async function hasStringAsync(): Promise<boolean> {
    return text !== '';
}

export function __reset(): void {
    text = '';
}
