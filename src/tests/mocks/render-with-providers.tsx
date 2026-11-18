import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import {
    type RenderHookOptions,
    type RenderOptions,
    render,
    renderHook,
} from '@testing-library/react-native';
import type { ComponentType, ReactElement, ReactNode } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const TEST_METRICS = {
    frame: { x: 0, y: 0, width: 390, height: 844 },
    insets: { top: 47, right: 0, bottom: 34, left: 0 },
};

type ExtraWrapper = ComponentType<{ children: ReactNode }>;

interface ProviderOptions {
    queryClient?: QueryClient;
    wrapper?: ExtraWrapper;
}

export function createTestQueryClient(): QueryClient {
    return new QueryClient({
        defaultOptions: {
            queries: {
                retry: false,
                gcTime: Number.POSITIVE_INFINITY,
                staleTime: 0,
            },
            mutations: { retry: false },
        },
    });
}

function makeWrapper(queryClient: QueryClient, Extra?: ExtraWrapper) {
    return function Providers({ children }: { children: ReactNode }) {
        return (
            <QueryClientProvider client={queryClient}>
                <SafeAreaProvider initialMetrics={TEST_METRICS}>
                    {Extra ? <Extra>{children}</Extra> : children}
                </SafeAreaProvider>
            </QueryClientProvider>
        );
    };
}

export async function renderWithProviders(
    ui: ReactElement,
    options: ProviderOptions & Omit<RenderOptions, 'wrapper'> = {},
) {
    const { queryClient = createTestQueryClient(), wrapper, ...rest } = options;
    const result = await render(ui, {
        ...rest,
        wrapper: makeWrapper(queryClient, wrapper),
    });
    return { ...result, queryClient };
}

export async function renderHookWithProviders<Result, Props>(
    callback: (props: Props) => Result,
    options: ProviderOptions & Omit<RenderHookOptions<Props>, 'wrapper'> = {},
) {
    const { queryClient = createTestQueryClient(), wrapper, ...rest } = options;
    const result = await renderHook(callback, {
        ...rest,
        wrapper: makeWrapper(queryClient, wrapper),
    });
    return { ...result, queryClient };
}
