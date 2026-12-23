import { View } from 'react-native';
import Animated from 'react-native-reanimated';

import { BOB } from '@/views/onboarding/config/intro-3/crowd-motion';
import type { CrowdPerson as Person } from '@/views/onboarding/model/intro-3/build-crowd';
import { Phone } from '@/views/onboarding/ui/intro-3/phone';

interface CrowdPersonProps {
    person: Person;
    animated: boolean;
}

export function CrowdPerson({ person, animated }: CrowdPersonProps) {
    const { box, color, head, headLeft, bodyTop, phone } = person;

    return (
        <Animated.View
            className="absolute"
            style={[
                box,
                animated && {
                    ...BOB,
                    animationDuration: person.bobMs,
                    animationDelay: person.bobDelayMs,
                },
            ]}
        >
            {phone && <Phone phone={phone} color={color} animated={animated} />}
            <View
                className="absolute top-0"
                style={{
                    left: headLeft,
                    width: head,
                    height: head,
                    borderRadius: head / 2,
                    backgroundColor: color,
                }}
            />
            <View
                className="absolute bottom-0 left-0"
                style={{
                    top: bodyTop,
                    width: box.width,
                    borderTopLeftRadius: head,
                    borderTopRightRadius: head,
                    backgroundColor: color,
                }}
            />
        </Animated.View>
    );
}
