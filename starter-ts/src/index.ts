// # 1
interface Dog {
    name: string;
    age: number;
    breed: string;
    neutered: boolean;
    favoriteSnack?: string;
}
// # 2
const dogA: Dog = {
    name: "Doggie",
    age: 12,
    breed: "Yorkshire",
    neutered: true,
    favoriteSnack: "Scoobie-Snacks" // # 3
};

// # 2
const dogB: Dog = {
    name: "Peppie",
    age: 5,
    breed: "Golden Retriever",
    neutered: false
};

// # 4
interface Animal {
    species: string;
    age: number;
    name: string;
    favorites: string[];
}

// # 5
import { dogToAnimal } from "./dog-utils.js";

// # 6
const dogs: Dog[] = [dogA, dogB];

// # 7
function arraytest() {
    const arrayAnDogs = dogs.map((dog) => dogToAnimal(dog));
    for (const zaehler of arrayAnDogs) {
        console.log(zaehler)
        console.log("--- Zwischenzeile ---")
    }
}

// Tests
console.log("\ndogtoAnimal function with dogA")
console.log(dogToAnimal(dogA));

console.log("\ndogtoAnimal function with dogB")
console.log(dogToAnimal(dogB));

console.log("\nArraytest")
console.log(arraytest())
