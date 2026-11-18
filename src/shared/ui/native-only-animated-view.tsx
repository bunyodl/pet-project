import type * as React from 'react';
import { Platform, Pressable, View } from 'react-native';
import Animated from 'react-native-reanimated';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type AnimatedViewProps = React.ComponentProps<typeof Animated.View> & {
    as?: 'View';
    className?: string;
};
type AnimatedPressableProps = React.ComponentProps<typeof AnimatedPressable> & {
    as: 'Pressable';
    className?: string;
};

// React Native Reusables' helper: enter/exit animations run on native only.
// Reusables renders bare children on web; here web gets a plain View /
// Pressable instead, because the kit hands its classes to this element
// (`asChild` parts) and the web preview must still draw it.
function NativeOnlyAnimatedView({
    as,
    ...props
}: AnimatedViewProps | AnimatedPressableProps) {
    if (Platform.OS === 'web') {
        const { entering: _entering, exiting: _exiting, ...rest } = props;
        return as === 'Pressable' ? (
            <Pressable {...(rest as React.ComponentProps<typeof Pressable>)} />
        ) : (
            <View {...(rest as React.ComponentProps<typeof View>)} />
        );
    }
    return as === 'Pressable' ? (
        <AnimatedPressable
            {...(props as React.ComponentProps<typeof AnimatedPressable>)}
        />
    ) : (
        <Animated.View
            {...(props as React.ComponentProps<typeof Animated.View>)}
        />
    );
}

export { NativeOnlyAnimatedView };
