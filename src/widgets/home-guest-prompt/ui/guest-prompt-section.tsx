import { useGuestPrompt } from '../model/hooks/use-guest-prompt';
import { GuestPromptCard } from './guest-prompt-card';

export function GuestPromptSection() {
    const { visible, dismiss } = useGuestPrompt();

    return visible ? <GuestPromptCard onDismiss={dismiss} /> : null;
}
