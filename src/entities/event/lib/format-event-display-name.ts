export function formatEventDisplayName({
    name,
    title,
}: {
    name: string;
    title?: string | null;
}): string {
    const trimmedTitle = title?.trim();
    return trimmedTitle ? `${name}: ${trimmedTitle}` : name;
}
