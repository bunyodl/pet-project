const SIX_DIGITS = /^\d{6}$/;

export function parsePastedCode(text: string): string | null {
    const code = text.replace(/\s/g, '');
    return SIX_DIGITS.test(code) ? code : null;
}
