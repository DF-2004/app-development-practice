import { ThemedText } from '@/components/themed-text';

export interface DogProfile {
    name: string;
    age: number;
    breed: string;
}

type Props = {
    dog: DogProfile;
    showAge?: boolean;
};

export function DogProfileFunction({ dog, showAge = true }: Props) {
    if (dog.name === '') {
        return null;
    }

    return (
        <ThemedText>
            Name: {dog.name}{showAge && ` (${dog.age})`} - {dog.breed}
        </ThemedText>
    );
}