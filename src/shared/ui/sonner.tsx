import { Toaster as SonnerToaster } from 'sonner-native';
import { useResolveClassNames } from 'uniwind';

// Look of web sonner 1.7.4 at phone width (its styles.css): radius 8, padding
// 16, 0 4 12 shadow at 10%, title 13 / 500, 16 from the screen edge.
function Toaster() {
    // Class names, not useCSSVariable: Tailwind only emits a token's variable
    // when a class uses it, and no class may use `popover` yet.
    const { backgroundColor, borderColor } = useResolveClassNames(
        'bg-popover border-border',
    );
    const { color } = useResolveClassNames('text-popover-foreground');

    return (
        <SonnerToaster
            theme="light"
            position="bottom-center"
            richColors={false}
            offset={16}
            style={{
                backgroundColor: backgroundColor,
                borderColor: borderColor,
                borderWidth: 1,
                borderRadius: 8,
                padding: 16,
                elevation: 0,
                shadowOpacity: 0,
                boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
            }}
            toastOptions={{
                titleStyle: {
                    color: color,
                    fontFamily: 'Inter_500Medium',
                    fontWeight: '400',
                    fontSize: 13,
                    lineHeight: 19.5,
                },
                descriptionStyle: {
                    color: color,
                    fontFamily: 'Inter_400Regular',
                    fontSize: 13,
                    lineHeight: 18.2,
                },
            }}
        />
    );
}

export { Toaster };
