import { View } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';

import { CROWD } from '@/views/onboarding/model/intro-3/build-crowd';
import { CrowdPerson } from '@/views/onboarding/ui/intro-3/crowd-person';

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
