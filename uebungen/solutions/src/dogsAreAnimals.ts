
// 1. Erstelle ein interface IDog mit den Attributen: Name, Alter, Rasse, kastriert.
interface IDog {
    name: string,
    age:number,
    race:string,
    isCastrated: boolean
}
// 2. Erzeuge zwei Objekte vom Typen IDog: dogA, dogB.
const dogA : IDog = {
    name: 'Tina',
    age: 6,
    race: 'Chihuhua',
    isCastrated: false
} 
const dogB : IDog = {
    name: 'Timothy',
    age: 4,
    race: 'Greyhound',
    isCastrated: true
} 
// 3. Füge dem interface das optionale Attribut Lieblingssnack hinzu.
interface IDog {
    name: string,
    age:number,
    race:string,
    isCastrated: boolean
    favortieSnack?: string
}
// 4. Gegeben ist das interface IAnimal. 
//     Erstelle eine Funktion `dogToAnimal()`, die eine Variable von Typ IDog animmt und ein entsprechendes Objekt von Typ IAnimal ausgibt. Rufe die Funktion mit dogA auf und lasse dir das Ergebnis ausgeben.
// ```ts
interface IAnimal {
    species: string,
    age: number,
    name: string,
    favorites: string[]
}
// ```

function dogToAnimal(dog: IDog) : IAnimal {
    return {
        species: 'dog',
        age:  dog.age,
        name:  dog.name,
        favorites: dog.favortieSnack ? [dog.favortieSnack] : []
    }
}
// 5. Lagere die Funktion in eine separate Datei aus.
// 6. Erstelle einen Array mit mehreren IDog-Objekten.

const dogs = [dogA, dogB];
// 7. Erzeuge mit der map Funktion einen neuen Array, der die dazugehörigen IAnimal-Objekte enthält und gebe alle Objekte über einen for-Loop aus.
const animals = dogs.map(dogToAnimal);