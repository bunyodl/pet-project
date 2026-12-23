import * as React from 'react';

type AlertDialogVariant = 'default' | 'designed';
interface AlertDialogLook {
    variant: AlertDialogVariant;
    destructive: boolean;
}

const AlertDialogLookContext = React.createContext<AlertDialogLook>({
    variant: 'default',
    destructive: false,
});

function useAlertDialogLook() {
    return React.useContext(AlertDialogLookContext);
}

export type { AlertDialogVariant };
export { AlertDialogLookContext, useAlertDialogLook };
