import { useFeedItems } from './use-feed-items';

export function useUnreadCount(): number {
    return useFeedItems().items.filter(item => item.unread).length;
}
