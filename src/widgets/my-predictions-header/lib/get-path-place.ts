export function getPathPlace(index: number, currentIndex: number) {
    if (index === currentIndex) {
        return 'current';
    }
    return index < currentIndex ? 'past' : 'future';
}
