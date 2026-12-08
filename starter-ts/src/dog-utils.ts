// # 5
export interface Dog {
    name: string;
    age: number;
    breed: string;
    neutered: boolean;
    favoriteSnack?: string;
}

export interface Animal {
    species: string;
    age: number;
    name: string;
    favorites: string[];
}


export function dogToAnimal(dog:Dog): Animal {
    return {
        species: "Hund",
        age: dog.age,
        name: dog.name,
        favorites: dog.favoriteSnack ? [dog.favoriteSnack] : [],
    };
}