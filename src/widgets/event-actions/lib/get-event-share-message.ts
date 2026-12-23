import { buildWebUrl } from '@/shared/lib/urls/build-web-url';

export function getEventShareMessage(name: string, slug: string): string {
    return `${name}\n${buildWebUrl('events', slug)}`;
}
