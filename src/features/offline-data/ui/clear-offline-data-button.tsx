import { useState } from 'react';

import { Button } from '@/shared/ui/button';

import { formatMegabytes } from '../lib/format-megabytes';
import { useClearOfflineData } from '../model/hooks/use-clear-offline-data';
import { ClearOfflineDataDialog } from './clear-offline-data-dialog';

export function ClearOfflineDataButton({ totalBytes }: { totalBytes: number }) {
    const [open, setOpen] = useState(false);
    const { mutate, isPending } = useClearOfflineData();

    return (
        <>
            <Button
                variant="text"
                size="2xl"
                shape="default"
                className="rounded-none"
                textClassName="text-body-lg text-loss font-semibold"
                disabled={totalBytes <= 0}
                loading={isPending}
                onPress={() => setOpen(true)}
            >
                Clear Offline Data
            </Button>
            <ClearOfflineDataDialog
                sizeLabel={formatMegabytes(totalBytes)}
                open={open}
                onOpenChange={setOpen}
                onConfirm={() => mutate(totalBytes)}
            />
        </>
    );
}
