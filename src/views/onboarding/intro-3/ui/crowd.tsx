import { View } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';

import { CROWD } from '@/views/onboarding/intro-3/model/build-crowd';
import { CrowdPerson } from '@/views/onboarding/intro-3/ui/crowd-person';

export function Crowd() {
    const reduced = useReducedMotion();

    return (
        <View aria-hidden pointerEvents="none" className="absolute inset-0">
            {CROWD.map(person => (
                <CrowdPerson
                    key={person.key}
                    person={person}
                    animated={!reduced}
                />
            ))}
        </View>
    );
}
