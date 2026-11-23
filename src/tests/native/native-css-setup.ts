// Jest runs Reanimated's web build of AnimatedComponent, which skips the CSS
// manager the phone uses. This puts the phone's CSS manager back, with the
// native calls stubbed, so its normalization (timing functions, durations,
// keyframes, transitions) rejects the same values it rejects on the phone.
// React hands a thrown error to an error boundary without a console message
// under Jest, so every error is also kept in globalThis.nativeCssErrors.
jest.mock('react-native-reanimated/lib/module/css/native/proxy', () => ({
    setViewStyle: jest.fn(),
    setCSSEventHandler: jest.fn(),
    markNodeAsRemovable: jest.fn(),
    unmarkNodeAsRemovable: jest.fn(),
    registerCSSKeyframes: jest.fn(),
    unregisterCSSKeyframes: jest.fn(),
    applyCSSAnimations: jest.fn(),
    unregisterCSSAnimations: jest.fn(),
    runCSSTransition: jest.fn(),
    unregisterCSSTransition: jest.fn(),
    registerPseudoStyles: jest.fn(),
    unregisterPseudoStyles: jest.fn(),
}));

jest.mock(
    'react-native-reanimated/lib/module/css/component/AnimatedComponent.js',
    () => {
        const Web = jest.requireActual(
            'react-native-reanimated/lib/module/css/component/AnimatedComponent.js',
        ).default;
        const NativeManager = jest.requireActual(
            'react-native-reanimated/lib/module/css/native/managers/CSSManager.js',
        ).default;
        const errors: string[] = [];
        (globalThis as { nativeCssErrors?: string[] }).nativeCssErrors = errors;
        let nextViewTag = 1;

        class NativeCssAnimatedComponent extends Web {
            nativeManager: InstanceType<typeof NativeManager> | undefined;

            validateNativeCss(props: object) {
                this.nativeManager ??= new NativeManager(
                    { viewTag: nextViewTag++, shadowNodeWrapper: {} },
                    this.ChildComponent.displayName ?? this.ChildComponent.name,
                );
                try {
                    this.nativeManager.update(this._cssStyle, props);
                } catch (error) {
                    errors.push(String(error));
                    throw error;
                }
            }

            componentDidMount() {
                super.componentDidMount();
                this.validateNativeCss(this.props);
            }

            shouldComponentUpdate(nextProps: object) {
                const update = super.shouldComponentUpdate(nextProps);
                this.validateNativeCss(nextProps);
                return update;
            }
        }
        return { __esModule: true, default: NativeCssAnimatedComponent };
    },
);
