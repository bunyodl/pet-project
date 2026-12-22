import { Switch } from '@/shared/ui/switch';

import { useKeepPagesForOffline } from '../model/hooks/use-keep-pages-for-offline';

export function KeepPagesSwitch() {
    const { keepPages, setKeepPages } = useKeepPagesForOffline();

    return (
        <Switch
            checked={keepPages}
            onCheckedChange={setKeepPages}
            label="Keep pages for offline"
            caption="Events, fighters and picks you open"
            className="min-h-16 px-4 py-2"
        />
    );
}
