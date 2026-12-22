export function parseSlide(value: string | undefined): number {
    const slide = Number(value);
    return Number.isInteger(slide) ? slide : 0;
}
