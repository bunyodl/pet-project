import * as React from 'react';
import { Text as RNText } from 'react-native';

import { MAX_FONT_SIZE_MULTIPLIER } from '@/shared/config/accessibility';
import { cn } from '@/shared/lib/class-names/cn';

// Native text does not inherit from the parent view, so a container puts the
// text classes its children need here and kit Text / Icon read them.
const TextClassContext = React.createContext<string | undefined>(undefined);
// Default icon size a container hands to the kit Icon inside it.
const IconClassContext = React.createContext<string | undefined>(undefined);
// Set by tabs / accordions: becomes `data-state` on Text and Icon, so
// `data-[state=active]:text-...` classes from the contexts apply.
const TextStateContext = React.createContext<string | undefined>(undefined);
// Private: true inside a kit Text, where text inherits like a web `span`.
const InsideTextContext = React.createContext(false);

type TextProps = React.ComponentProps<typeof RNText> & {
    className?: string;
};

function Text({ className, ...props }: TextProps) {
    const contextClass = React.useContext(TextClassContext);
    const state = React.useContext(TextStateContext);
    const inside = React.useContext(InsideTextContext);

    return (
        <InsideTextContext.Provider value>
            <RNText
                maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER}
                data-state={state}
                className={cn(
                    !inside && 'text-foreground text-body-lg font-normal',
                    !inside && contextClass,
                    className,
                )}
                {...props}
            />
        </InsideTextContext.Provider>
    );
}

// Web puts bare strings inside any element; native needs them in a Text.
// Adjacent strings and numbers share one Text so `{n} items` stays one run.
function wrapTextChildren(
    children: React.ReactNode,
    props?: TextProps,
): React.ReactNode {
    const result: React.ReactNode[] = [];
    let run: (string | number)[] = [];
    const flush = () => {
        if (run.length > 0) {
            result.push(
                <Text key={`text-${result.length}`} {...props}>
                    {run}
                </Text>,
            );
            run = [];
        }
    };
    for (const child of React.Children.toArray(children)) {
        if (typeof child === 'string' || typeof child === 'number') {
            run.push(child);
        } else {
            flush();
            result.push(child);
        }
    }
    flush();
    return result;
}

export type { TextProps };
export {
    IconClassContext,
    Text,
    TextClassContext,
    TextStateContext,
    wrapTextChildren,
};
