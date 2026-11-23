import { type EventDetailsResponse, groupFightCards } from '@/entities/event';

export function getEventBoutsChip(event: EventDetailsResponse): string | null {
    const cards = groupFightCards({ fightCards: event.fightCards });
    const fights =
        cards.length > 0
            ? cards.flatMap(card => card.fights)
            : event.cancelledFights;
    const count = fights.length;
    const bouts =
        count > 0 ? `${count} ${count === 1 ? 'Bout' : 'Bouts'}` : null;

    if (event.status === 'cancelled') {
        return bouts ? `${bouts} · Cancelled` : null;
    }

    const parts = [cards[0]?.fights[0]?.discipline, bouts];

    return parts.filter(Boolean).join(' · ') || null;
}
