import { useRouter } from 'expo-router';
import { useState } from 'react';

import { Button } from '@/shared/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogTitle,
    DialogTrigger,
} from '@/shared/ui/dialog';

import { SuggestEditButton } from './suggest-edit-button';

type EntityType = 'athletes' | 'events' | 'organizations';

const DESCRIPTIONS: Record<EntityType, string> = {
    events: "Submit revisions or new data for event's page, or details on unlisted matches in an event's fightcard",
    organizations: "Submit revisions or new data for organization's page",
    athletes: "Submit revisions or new data for fighter's page",
};

interface SuggestEditDialogProps {
    entityType: EntityType;
    entityId: number;
    entityName: string;
    triggerAriaLabel?: string;
}

export function SuggestEditDialog({
    entityType,
    entityId,
    entityName,
    triggerAriaLabel,
}: SuggestEditDialogProps) {
    const router = useRouter();
    const [open, setOpen] = useState(false);

    const handleProceed = () => {
        setOpen(false);
        // expo-router encodes the params once; the contact screen reads them.
        router.push({
            pathname: '/contact',
            params: {
                subject: entityType,
                id: String(entityId),
                name: entityName,
            },
        });
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <SuggestEditButton aria-label={triggerAriaLabel} />
            </DialogTrigger>
            <DialogContent className="max-w-[500px] gap-6 rounded-2xl p-6">
                <DialogTitle className="text-center text-xl font-semibold">
                    Suggest an edit
                </DialogTitle>
                <DialogDescription className="text-muted-foreground text-center text-base">
                    {DESCRIPTIONS[entityType]}
                </DialogDescription>
                <Button
                    variant="default"
                    shape="greyball"
                    size="2xl"
                    onPress={handleProceed}
                >
                    Proceed
                </Button>
            </DialogContent>
        </Dialog>
    );
}
