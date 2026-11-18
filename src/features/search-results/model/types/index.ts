export interface SearchResultEntity {
    id: number;
    slug: string;
    title: string;
    subtitle: string | null;
    initials: string;
    link: string;
    imageUrl: string;
}
