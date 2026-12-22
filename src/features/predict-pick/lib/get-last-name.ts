export function getLastName(fullName: string): string {
    return fullName.trim().split(/\s+/).at(-1) ?? fullName;
}
