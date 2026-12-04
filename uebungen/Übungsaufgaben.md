# Aufgaben App-Entwicklung

## 1.04 Typescript - Projekt

1. Installiere - falls noch nicht geschehen - Node LTS
2. Überprüfe deine Installation mit `node --version`
3. Erstelle ein Verzeichnis `starter-ts` und navigiere hinein
4. Führe im Verzeichnis folgende Befehle aus:
```bash
npm init -y && npm i -D typescript ts-node @types/node tsx && npx tsc --init
```
5. Lege ein Verzeichnis `src` mit einer Datei `index.ts` an
6. Schreibe in die Datei ein einfaches Hello world Skript:
```ts
console.log('Hello World')
```
7. Baue das script mit `npx tsc`. 
    - Was passiert? 
    - Wie kann man die Ausgabe mit der tsconfig ändern?
8. Führe das Skript über `node src/indext.js` aus
9. Führe das Skript mit `npx tsx src/index.ts` aus

### Fehlerquellen

Execution Policy unter Windows erlaubt nicht, dass npx Skript auszuführen => kann mit Set-ExecutionPolicy über Powershell geändert werden

## 1.05 Typescript - 101

Wenn Typescript noch ganz neu für dich ist, hole dir hier ein bisschen Hilfe: [Hilfe](#hilfestellungen-typescript)

### Hunde sind auch nur Tiere

1. Erstelle ein interface IDog mit den Attributen: Name, Alter, Rasse, kastriert.
2. Erzeuge zwei Objekte vom Typen IDog: dogA, dogB.
3. Füge dem interface das optionale Attribut Lieblingssnack hinzu.
4. Gegeben ist das interface IAnimal. 
    Erstelle eine Funktion `dogToAnimal()`, die eine Variable von Typ IDog animmt und ein entsprechendes Objekt von Typ IAnimal ausgibt. Rufe die Funktion mit dogA auf und lasse dir das Ergebnis ausgeben.
```ts
interface IAnimal {
    species: string,
    age: number,
    name: string,
    favorites: string[]
}
```
5. Lagere die Funktion in eine separate Datei aus.
6. Erstelle einen Array mit mehreren IDog-Objekten.
7. Erzeuge mit der map Funktion einen neuen Array, der die dazugehörigen IAnimal-Objekte enthält und gebe alle Objekte über einen for-Loop aus.

### Wohin mit all den Filmen?

1. Erstelle ein Interface `IMovie` zu folgendem JSON-Format:
```json 
    {
    "Title": "Super",
    "Year": "2010",
    "Rated": "R",
    "Released": "10 Jun 2011",
    "Runtime": 96,
    "Poster": "https://m.media-amazon.com/images/M/MV5BZTUzMDU3NWUtNjdlMy00MGQ3LTk2M2ItNWVhNTlhZjkyMDExXkEyXkFqcGc@._V1_SX300.jpg",
    "Ratings": [
        {
            "Source": "Internet Movie Database",
            "Value": "6.7/10"
        }
    ],
    "Metascore": 50,
    "imdbRating": 6.7,
    "Response": true
}
```
2. **Extra**: Gibt es Tools, die dir diese Arbeit abnehmen können? IDE Plugins, Online-Tools?
3. Definiere ein Interface `IMovieWithMeta`, das IMovie erweitert um: `id, createdAt, updatedAt`
4. Schreibe eine Funktion, die ein `IMovie` nimmt und ein `IMovieWithMeta` mit generierter id und aktuellen Timestamps zurückgibt
5. Schreibe Funktionen, die einen Array `IMovie[]` entgegen nehemen und folgendes zurückgeben:
    - alle nach einem gegebenen Jahr `year`
    - alle mit einem Metscore größer, als ein gegebener Score `score`
    - die 3 mit dem höchten Metascroe
    - den Durchschnittsscore aller Filme
    - die Durchschnittsruntime aller Filme
    - Durchschnittswerte als Tupel `[meanScore, meanRuntime]`
    - Durchschnittswerte als Objekt `{meanScore: 10, meanRuntime: 10}`

## 1.07	Expo App – Projekt

Nutze für diese Aufgaben die [Expo-Dokumentation](https://docs.expo.dev/get-started/create-a-project/)

1. Erstelle eine Expo-App mit dem Default Template
2. Starte die App und bringe Sie auf einem mobilen Endgerät ans Laufen

=> Sollte bei dir alles sofort klappen kannst du direkt zu den 1.08 Aufgaben übergehen.

## 1.08	Expo App - Erkundung

1. Finde heraus, was folgende Dateien tun:
    - src/app/_layout.tsx
    - src/app/index.tsx
    - app.json
2. Ändere den Text in der App
3. Welche Commands hat das Expo CLI? (s. [hier](https://docs.expo.dev/develop/tools/#expo-cli))

### Zusätzliche Aufgaben

4. Ändere das Icon der App
5. Ändere das Standard-Format der App zu immer horizontal
6. Welche Dateien befinden sich in der gitignore?
    - Ist es sinnvoll weitere Dateien in die gitignore zu schreiben?
7. Welche Pfade sind in der tsconfig hinterlegt und was bewirkt das?
    - Wo befindet sich die base-config (extends)?

### Finnally()

Bevor du weitere Aufgaben anfängst: Setze das Projekt zurück um einen blanken Start für zukünftige Übungen zu erhalten [s.Doku](https://docs.expo.dev/get-started/next-steps/)

## 1.09	React – Komponenten


### Eine ganze Liste Hunde

1. Erstelle eine Funktion (Komponente) mit dem Namen `DogProfile` in einer neuen Datei, die zunächst folgendes zurückgibt: `<Text>Dog</Text>`
    - Die Datei sollte unter `/src/components` liegen
2. Exportiere die Komponente und importiere sie in der `index.tsx`
3. Füge drei Instanzen der Komponente auf der Index-Seite ein, sodass auf dem Screen dreimal 'Dog' angezeigt wird.
4. Erweitere die Komponente so, dass folgende Props übergeben werden können:
    - name (string)
    - age (number)
    - breed (string)
5. Erweitere die Komponente so, dass alle Attribute im erzeugten Html angezeigt werden:
    - `<Text>Name: Lilly (5) - Spaniel</Text>`
6. Instanziiere die Komponente auf der Index-Seite dreimal mit unterschiedlichen Daten.
7. Ändere die Komponente so, dass statt einzelner Props ein Objekt `dog` als Prop übergeben wird:
    - dog: { name: string; age: number; breed: string }
    - Die Ausgabe soll unverändert bleiben.
8. Ergänze DogProfile um eine optionale Prop showAge (Standard: true). Wenn showAge=false, wird das Alter nicht angezeigt.
9. Wenn der Name des Hundes ein leerer String ist, soll die Komponente nur einen leeren Tag `<></>` zurückgeben.
10. Lege in der index.tsx einen Array mit drei Hunden an und erzeuge für jeden Eintrag eine passende Komponenten-Instanz.

### Da wusste jemand nicht was Komponenten sind

**Hinweis:** Für diese Aufgaben ignorieren wir das styling vorerst. Dieses ist für diese Aufgabe nicht von Relevanz und lässt lediglich das Endprodukt schöner anzusehen.

11. Schaue dir den Code in 1.09#11.txt an und versuche zu verstehen, was dieser anzeigt ohne ihn kompilieren zu lassen. 
12. Kopiere den Code nun einmal in deine App hinein und schaue was er ausgibt.
13. Versuche den Code verständlicher und simpler zu gestalten, indem du Komponenten nutzt.
    - Was wiederholt sich vom Design her? (DRY)
    - Was ist nur schwer lesbar in seiner jetztigen Form? (KISS)

## 1.10	React – Hooks

### Zahlen werden größer und kleiner

1. Lasse auf dem Screen eine Zahl und einen Button erscheinen.
2. Die Zahl soll bei einem Klick des Buttons um eins erhöht werden
3. Nach 2 Sekunden, soll die Zahl einmalig um 10 erhöht werden.
4. Wenn die Zahl einen runden Wert (10,20,...) annimmt, soll das in der Konsole geloggt werden.
5. Füge einen Button hinzu der sagt 'Start Countdown'. Wird dieser Button gedrückt soll die Zahl jede Sekunde um eins abnehmen bis sie Null erreicht.
6. Erreicht die Zahl nach Ablauf des Countdowns wieder Null, so soll ein Text 'Countdown finished' erscheinen.

### Wer nicht fragt...

Erstelle ein kleines Quiz mit 1-2 Fragen.
- Die Frage(n) werden angezeigt
- In einem TextInput kann die Antwort eingegeben werden
- Über Button kann die Antwort geprüft werden
- Je nach Richtigkeit erscheint die Nachricht 'Falsche Antwort' oder 'Richtige Antwort'

### Neuer Hund

Erstelle ein Formular, um einen Hund anzulegen mit Name, Alter, Rasse, auf Button Klick soll dazu ein passendes JSON auf der Konsole angezeigt werden. Z.B:
```json
{
    "name": "Lilly",
    "age": 2,
    "breed": "Spaniel"
}
```
Im Anschluss sollte sich das Formular von alleine leeren.

## App-Dev

### #1

- Gitlab Projekt klonen
- Eigenen Branch ab Tag #1-Start erstellen
- git checkout –b <name>-weather '#1-Start'
- App starten

### #2

- Welche Daten werden für die Wetteranzeige benötigt?
- Erstelle eine kurze Liste
- Erstelle ein geeignetes Interface `WeatherData`

#### 🌟 Zusatz:

- Welche weiteren Daten könnte man anzeigen lassen?
- Wie könnte man das `WeatherData` Interface entsprechend erweitern?

### #3

- Erstelle einen Hook `useWeatherData`, der `WeatherData` zurückgibt
- Gebe statisch Mock-Daten zurück
- Nutze den Hook in der Index Datei und zeige die Temperatur und Stadt an

#### 🌟 Zusatz:

- Zeige zusätzliche Daten an (s. Zusatz #2)

### #4

- Zeige ebenfalls ein Wetter-Icon und den Wochentag an
- Blende den ScreenHeader aus

#### 🌟 Zusatz:
- Binde ein weiteres Icon ein, um anzuzeigen, dass es sich um den aktuellen Standort handelt
- Das Icon soll nur angezeigt werden, wenn ein parameter `isCurrentLocation` true ist

### #5

- Erstelle eine separate styles Datei
- Nutze Views, sodass die Hauptwetterdaten die Hälfte des Screens - einnehmen
- Style die Elemente, sodass diese stimmig aussehen
    - Muss sich nicht 1:1 an die Referenz halten

### #6

- Zeige Informationen zu den kommenden Tagen auf dem unteren Bildschirm - der App an.
- Nutze sinnvoll ScrollView und Komponenten
- Style die Elemente, sodass diese zum Rest der Anwendung passen

### #7

- Teste im Browser verschiedene Device-Größen
- Passe dein Styling so an, dass deine App auf den gängigsten Devices gut angezeigt wird

#### 🌟 Zusatz:

- teste mehrere Methoden und erkläre Unterschiede, Vor- und Nachteile
- gibt es Bibliotheken, die einen hierbei unterstützen können

### #8

- Schreibe useWeatherData so um, dass aktuelle Daten zurückgegeben werden
- Nutze dafür die [WetterAPI](https://open-meteo.com/en/docs)

#### 🌟 Zusatz:

- Können noch zusätzliche Daten aus der API gezogen und angezeigt werden? (s. Zusatz #2 und #3)

### #9

- Nutze zum Abfragen der Wetterdaten den aktuellen Standort des Gerätes
- Nutze dafür expo-location

#### 🌟 Zusatz:

- Zeige eine Fehlermeldung auf dem Screen an, wenn die Erlaubnis verweigert wird

### #10

- Erstelle weiteren Screen `Settings`
- Lasse den Header anzeigen
- Mache den Settings-Screen über einen Button erreichbar

#### 🌟 Zusatz:

- Überprüfe, wie man auch durch eine swipe Gesture auf den Settings-Screen navigieren kann

### #11

- Erstelle einen Hook `useSettings`
- Der Hook gibt zurück
    - Die aktuellen Settings
    - Eine Funktion zum ändern der aktuellen Settings
- Nutze den Async-Storage zum Speichern der Settings

Die Settings sollten beinhalten:
- zusätzliche Locations

#### 🌟 Zusatz:

- Was könnten die Settings weiterhin beinhalten? (Theme, Language, ...)

### #12

- Lasse die zusätzlichen Locations auf dem Settings-Screen anzeigen
- Füge ein Suchfeld hinzu
    - Suche per API nach Städten
    - Ausgewählte Stadt wird den Settings als zusätzliche Location hinzugefügt

#### 🌟 Zusatz:

- Prüfe, wie du die zusätzlichen Locations zu dem aktuellen Wetterscreen hinzufügen kannst

## Hilfestellungen Typescript

### Types

Folgende Typen sollte man für die Arbeit mit Typescript kennen.

```ts
let name: string = "John"
let age: number = 30
let hours: number = 2.5 // number can be int or float
let isActive: boolean = true
let something: any = "anything"
let somethingUnkown: unkown = "don't know"
```

Wenn eine Variable zur Laufzeit verschiedene Typen annehmen kann können diese mit einer Pipe verknüpft angegeben werden:
```ts
let nameOrAge: string | number = "John"
nameOrAge = 10 // is okay
nameOrAge = true // is not okay
```
#### null vs undefined

In Typescript gibt es zwei Werte, die anzeigen, dass eine Variable leer ist.

**undefined** Nicht gesetzte Variablen sind automatisch undefined. Es zeigt somit an, dass kein Wert gegeben ist. WIrd verwendet wenn.

**null** Muss explizit zugewiesen werden. Hier ist also der Wert absichtlich auf leer gesetzt worden.

`undefined means “not set” — null means “set to nothing.”`

Im Allgemeinen ist es ratsam eine einheitliche Konvention im Team festzulegen, wie mit den beiden Werten umgegangen wird. Oft bietet es sich eher an mit undefined zu arbeiten, da dies bereits standardmäßig gesetzt wird und null nur in expliziten Fällen wie z.B. in Zusammenhang mit einer Datenbank zu nutzen. 

#### any vs unkown
Am Anfang kann der Unterschied zwischen unkown und any unklar sein.
Any ist eine Variable, mit der alles gemacht werden kann. Type-Checks werden hier nicht angewandt und so können mit diesem Typ schnell unvorhergesehene Fehler auftreten. Unkown lässt zwar ebenfalls jede Zuweisung zu, aber ohne eine explizite Assertion kann mit der unbekannten Variable nichts typspezifisches unternommen werden. Allgemein sollte, wenn der Typ bekannt ist immer auch dieser genutzt werden. Any sollte wenn möglich vermieden werden.

```ts
// Difference unkown vs any
let vAny: any = 10;          // We can assign anything to any
let vUnknown: unknown =  10; // We can assign anything to unknown just like any 

let s1: string = vAny;     // Any is assignable to anything 
let s2: string = vUnknown; // Invalid; we can't assign vUnknown to any other type (without an explicit assertion)

vAny.method();     // Ok; anything goes with any
vUnknown.method(); // Not ok; we don't know anything about this variable
```

### Interface

Ein Interface beschreibt die Struktur eines Objekts (Feldnamen + Typen).
Verwende für die geforderten Felder die Typen: string, number, boolean.
Ein Interface sieht wie folgt aus:
```ts
interface IHouse {
  rented: boolean,
  address: string,
  buildYear?: number // Fragezeichen => optional
  occupants: string[]
}
```
Wird ein Attribut als optional deklariert so kann es bei der Instanziierung des Objektes weggelassen werden und ist beim Zugriff undefined. 

Beim Erstellen von Objekten in Typescript kann der Typ wie folgt angegeben werden:

```ts
const myHouse : IHouse = {
    rented: true,
    address: 'tree-street 1',
    buildYear: 1996, // kann weggelassen werden
    occupants: ['me', 'my dog']
}
```

Interfaces können wie auch in Java von anderen interfaces erben:

Wir können beispielsweise IHouse um ein Attribut für die Etage erweitern und so `IAppartment` bekommen:
```ts
interface IAppartment extends IHouse {
  floor: number 
}
```

### Funktionen

Funktionen können in Typescript wie folgt deklariert werden:

```ts
function getOccupantCount(house: IHouse ) : number 
{
    return house.occupants.length;
}
```
Der Return Type wird hinter den Agumenten angegeben. In diesem Falle wird eine number zurückgegeben.

### Import / Export (Dateiauslagerung)

Um eine Funktion in einer anderen Datei nutzen zu können muss sie exportiert und in der Datei, wo sie genutzt werden soll, importiert werden:

```ts
// file: function.ts
export function getOccupantCount () {}
// file: index.ts
import {getOccupantCount} from './function';
```

### Array-Funktionen

#### Map()

Die Map Funktion kann einen Array durchlaufen und jedes Element einzeln transformieren. Das Ergebnis der Map Funktion ist ein neuer Array mit den transformierten Elementen. Der benutze Array bleibt dabei unverändert.

```ts
/*skipping declaration of houseA and houseB*/
const houses :IHouse[] = [houseA, houseB]

const occupantCounts = houses.map((house) => getOccupantCount(house));
// OR even simpler
const occupantCounts = houses.map(getOccupantCount);

// occupantCounts = [2,3]
// houses = [houseA, houseB]
```

#### Reduce

Die Reduce Methode reduziert den Array auf eine einzelne Zahl. So kann z.B. die Summe berechnet werden:

```ts
let someNumbers: number[] = [11, 89, 23, 7, 98];  
const baseValue = 0;
const sumFunc = (result, num) => {  
    return result + num;  
};
let sum: number = someNumbers.reduce(sumFunc, baseValue); 
```

Die Funktion startet mit dem baseValue in der Variable result. Die übergebene Funktion `sumFunc` wird für jede Nummer aufgerufen und überschreibt das result durch den Return-Wert. Der Return wird des letzten FUnktionsaufrufes wird zurückgegeben.

#### Filter

Die Filter Methode ist gut, um Objekte eines Arrays herauszusuchen:

```ts
const houses: IHouse[] = [{
    rented: true,
    address: 'tree-street 1',
    buildYear: 1996,
    occupants: ['me', 'my dog']
}];
const oldHouses = houses.filter((house) => house.buildYear < 1980);
```