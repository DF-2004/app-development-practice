# Aufgaben App-Entwicklung

> **Hinweise zur Bearbeitung**
>
> - Die Kapitelnummern entsprechen den Folien (z. B. Folie „1.06 – TypeScript - 101“ → Abschnitt 1.06).
> - Die Zeitangabe ⏱ entspricht der Praxiszeit auf der Folie.
> - Aufgaben mit 🌟 **Zusatz** sind optional – für alle, die schneller fertig sind.
> - Wenn TypeScript oder React noch neu für dich ist: Ganz unten findest du [Hilfestellungen TypeScript](#hilfestellungen-typescript) und [Hilfestellungen React](#hilfestellungen-react).

## 1.05 TypeScript-Projekt

⏱ 30 Minuten

1. Installiere – falls noch nicht geschehen – [Node.js (LTS)](https://nodejs.org/).
2. Überprüfe deine Installation mit `node --version` und `npm --version`.
3. Erstelle ein Verzeichnis `starter-ts` und navigiere hinein.
4. Führe im Verzeichnis folgende Befehle aus:

    ```bash
    npm init -y && npm i -D typescript tsx @types/node && npx tsc --init
    ```

5. Stelle das Projekt auf moderne JavaScript-Module (ESM) um:

    ```bash
    npm pkg set type=module
    ```

    > Ohne diese Einstellung meldet `tsc` später bei `import`/`export` einen Fehler (siehe [Fehlerquellen](#fehlerquellen)).

6. Lege ein Verzeichnis `src` mit einer Datei `index.ts` an.
7. Schreibe in die Datei ein einfaches Hello-World-Skript:

    ```ts
    console.log("Hello World");
    ```

8. Übersetze das Skript mit `npx tsc`.
    - Was passiert? Welche Dateien entstehen und wo?
    - Wie kann man über die `tsconfig.json` festlegen, dass die erzeugten Dateien in einem eigenen Ordner `dist` landen?
        <details><summary>Tipp</summary>

        In `compilerOptions` die Einträge `"rootDir": "./src"` und `"outDir": "./dist"` ergänzen.
        </details>

9. Führe das übersetzte Skript mit `node src/index.js` aus (bzw. `node dist/index.js`, wenn du `outDir` gesetzt hast).
10. Führe das Skript direkt mit `npx tsx src/index.ts` aus.
    - Was ist der Unterschied zu Schritt 8 und 9?
        <details><summary>Tipp</summary>

        `tsx` führt TypeScript direkt aus, ohne vorher JavaScript-Dateien zu erzeugen. Es prüft dabei aber **keine Typen** – das macht nur `tsc` (bzw. der Editor).
        </details>

### Fehlerquellen

- **Windows: „Die Ausführung von Skripts ist auf diesem System deaktiviert“**
  Die PowerShell-Ausführungsrichtlinie verhindert, dass `npx`-Skripte ausgeführt werden. Lösung (nur für den eigenen Benutzer):

    ```powershell
    Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
    ```

  Ist das auf dem Gerät gesperrt, stattdessen `npx.cmd …` verwenden oder die Eingabeaufforderung (cmd) statt der PowerShell nutzen.
- **Fehler bei `import`/`export` (TS1287, TS1295)**
  Die von `tsc --init` erzeugte Konfiguration erwartet ES-Module. In der `package.json` muss `"type": "module"` stehen (Schritt 5).
- **„Relative import paths need explicit file extensions“ (TS2835)**
  Bei eigenen Dateien muss der Import auf `.js` enden – auch wenn die Datei `.ts` heißt:
  `import { dogToAnimal } from "./dog-utils.js";`
- **`process` oder andere Node-Funktionen sind unbekannt**
  Die erzeugte `tsconfig.json` enthält `"types": []`. Für Node-Typen dort `"types": ["node"]` eintragen.

## 1.06 TypeScript 101

⏱ 60 Minuten · Einzelarbeit

Wenn TypeScript noch ganz neu für dich ist, hole dir hier ein bisschen Hilfe: [Hilfestellungen TypeScript](#hilfestellungen-typescript)

### Hunde sind auch nur Tiere

1. Erstelle ein Interface `DogProfile` mit den Attributen `name` (Name), `age` (Alter), `breed` (Rasse) und `neutered` (kastriert). Überlege dir passende Typen.
2. Erzeuge zwei Objekte vom Typ `DogProfile`: `dogA` und `dogB`.
3. Füge dem Interface das optionale Attribut `favoriteSnack` (Lieblingssnack) hinzu.
4. Gegeben ist das Interface `Animal`:

    ```ts
    interface Animal {
      species: string;
      age: number;
      name: string;
      favorites: string[];
    }
    ```

    Erstelle eine Funktion `dogToAnimal()`, die eine Variable vom Typ `DogProfile` annimmt und ein entsprechendes Objekt vom Typ `Animal` zurückgibt:
    - `species` ist immer `"Hund"`.
    - `favorites` enthält den Lieblingssnack – oder ist ein leeres Array, wenn der Hund keinen hat.

    Rufe die Funktion mit `dogA` auf und lass dir das Ergebnis ausgeben.
5. Lagere die Funktion in eine separate Datei aus (z. B. `src/dog-utils.ts`) und importiere sie in `index.ts`.
6. Erstelle ein Array mit mehreren `DogProfile`-Objekten.
7. Erzeuge mit der Funktion `map` ein neues Array, das die dazugehörigen `Animal`-Objekte enthält, und gib alle Objekte über eine `for`-Schleife aus.

### 🌟 Zusatz: Wohin mit all den Filmen?

1. Erstelle ein Interface `Movie` zu folgendem JSON-Format:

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

    > Achtung: `Year` ist im JSON ein **String**, kein `number`.

2. Gibt es Tools, die dir diese Arbeit abnehmen können? IDE-Plugins, Online-Tools?
3. Definiere ein Interface `MovieWithMeta`, das `Movie` um folgende Felder erweitert:
    - `id` (string)
    - `createdAt` und `updatedAt` (jeweils `Date`)
4. Schreibe eine Funktion, die ein `Movie` annimmt und ein `MovieWithMeta` mit generierter `id` und aktuellen Zeitstempeln zurückgibt.
    - Tipp: Eine eindeutige ID erzeugt `crypto.randomUUID()`, den aktuellen Zeitpunkt `new Date()`. Siehe auch [Spread-Operator](#spread-operator).
5. Schreibe Funktionen, die ein Array `Movie[]` entgegennehmen und Folgendes zurückgeben:
    - alle Filme nach einem gegebenen Jahr `year` (denk an die Umwandlung mit `Number(...)`)
    - alle Filme mit einem Metascore größer als ein gegebener Score `score`
    - die 3 Filme mit dem höchsten Metascore
    - den durchschnittlichen Metascore aller Filme
    - die durchschnittliche Laufzeit (`Runtime`) aller Filme
    - beide Durchschnittswerte als Tupel `[meanScore, meanRuntime]`
    - beide Durchschnittswerte als Objekt `{ meanScore: 10, meanRuntime: 10 }`

## 1.07 Expo-App – Projekt

⏱ 45 Minuten

Nutze für diese Aufgaben die [Expo-Dokumentation](https://docs.expo.dev/get-started/create-a-project/).

1. Erstelle eine Expo-App mit dem Default-Template.
2. Starte die App und bring sie zum Laufen:
    - im Browser (Taste `w` im Terminal),
    - auf einem mobilen Endgerät mit der App **Expo Go** (QR-Code scannen).

    > Handy und Laptop müssen im selben Netzwerk sein. Klappt die Verbindung nicht (z. B. wegen Firewall oder Proxy), starte die App mit `npx expo start --tunnel`.

→ Sollte bei dir alles sofort klappen, kannst du direkt zu den Aufgaben aus 1.08 übergehen.

## 1.08 Expo-App – Erkundung

⏱ 30 Minuten

1. Finde heraus, was folgende Dateien tun (je nach Template-Version liegt der Ordner `app` direkt im Projekt oder unter `src`):
    - `app/_layout.tsx`
    - `app/index.tsx`
    - `app.json`
2. Ändere den Text in der App.
3. Welche Befehle hat die Expo CLI? (s. [Expo CLI](https://docs.expo.dev/develop/tools/#expo-cli))

### 🌟 Zusatz

4. Ändere das Icon der App.
5. Stelle die App so ein, dass sie immer im Querformat angezeigt wird.
    - Tipp: Eintrag `orientation` in der `app.json`.
6. Welche Dateien und Ordner sind in der `.gitignore` eingetragen?
    - Ist es sinnvoll, weitere Dateien in die `.gitignore` zu schreiben?
7. Welche Pfade sind in der `tsconfig.json` hinterlegt und was bewirken sie?
    - Wo befindet sich die Basis-Konfiguration (`extends`)?

### Finally()

Bevor du mit weiteren Aufgaben anfängst: Setze das Projekt zurück, um einen leeren Start für die folgenden Übungen zu erhalten – mit `npm run reset-project` ([s. Doku](https://docs.expo.dev/get-started/next-steps/)).

## 1.09 React – Komponenten

⏱ 30 Minuten

### Eine ganze Liste Hunde

1. Erstelle eine Funktion (Komponente) mit dem Namen `DogProfile` in einer neuen Datei, die zunächst Folgendes zurückgibt: `<Text>Dog</Text>`
    - Die Datei sollte im Ordner `components` liegen (neben dem Ordner `app`).
2. Exportiere die Komponente und importiere sie in der `index.tsx`.
3. Füge drei Instanzen der Komponente auf der Index-Seite ein, sodass auf dem Screen dreimal „DogProfile“ angezeigt wird.
4. Erweitere die Komponente so, dass folgende Props übergeben werden können:
    - `name` (string)
    - `age` (number)
    - `breed` (string)
5. Erweitere die Komponente so, dass alle Attribute auf dem Screen angezeigt werden:
    - `<Text>Name: Lilly (5) - Spaniel</Text>`
6. Verwende die Komponente auf der Index-Seite dreimal mit unterschiedlichen Daten.
7. Ändere die Komponente so, dass statt einzelner Props ein Objekt `dog` als Prop übergeben wird:
    - `dog: { name: string; age: number; breed: string }`
    - Die Ausgabe soll unverändert bleiben.
8. Ergänze `DogProfile` um eine optionale Prop `showAge` (Standard: `true`). Wenn `showAge` `false` ist, wird das Alter nicht angezeigt.
    - Tipp: [Standardwerte für Props](#props-mit-standardwerten)
9. Wenn der Name des Hundes ein leerer String ist, soll die Komponente nichts anzeigen (`return null;`).
10. Lege in der `index.tsx` ein Array mit drei Hunden an und erzeuge mit `map` für jeden Eintrag eine passende Komponenten-Instanz.
    - Tipp: [Listen und `key`](#listen-und-key)

### Da wusste jemand nicht, was Komponenten sind

**Hinweis:** Das Styling ignorieren wir bei dieser Aufgabe vorerst. Es ist hier nicht relevant und sorgt lediglich dafür, dass das Endprodukt schöner aussieht.

11. Schau dir den Code in `1.09_11.txt` an und versuche zu verstehen, was er anzeigt, ohne ihn auszuführen.
12. Kopiere den Code nun in deine App und schau, was er ausgibt.

#### 🌟 Zusatz

13. Versuche, den Code mithilfe von Komponenten verständlicher und einfacher zu gestalten.
    - Was wiederholt sich vom Design her? (**DRY** – *Don't Repeat Yourself*: Gleiches nicht mehrfach schreiben, sondern wiederverwenden.)
    - Was ist in seiner jetzigen Form nur schwer lesbar? (**KISS** – *Keep It Simple, Stupid*: So einfach wie möglich halten.)

## 1.10 React – Hooks

⏱ 30 Minuten

Tipps: [Funktionale State-Updates](#funktionale-state-updates) und [Timer im useEffect](#timer-im-useeffect)

### Zahlen werden größer und kleiner

1. Lass auf dem Screen eine Zahl (Startwert 0) und einen Button erscheinen.
2. Die Zahl soll bei einem Klick auf den Button um eins erhöht werden.
3. Nach 2 Sekunden soll die Zahl einmalig um 10 erhöht werden.
4. Wenn die Zahl einen runden Wert (10, 20, …) annimmt, soll das in der Konsole geloggt werden. Die 0 zählt dabei nicht.
5. Füge einen Button „Start Countdown“ hinzu. Wird dieser Button gedrückt, soll die Zahl jede Sekunde um eins abnehmen, bis sie null erreicht.
6. Erreicht die Zahl nach Ablauf des Countdowns null, soll der Text „Countdown finished“ erscheinen.

### 🌟 Zusatz: Wer nicht fragt …

Erstelle ein kleines Quiz mit 1–2 Fragen.

- Die Frage(n) werden angezeigt.
- In einem `TextInput` kann die Antwort eingegeben werden (s. [Eingabefelder](#eingabefelder-textinput)).
- Über einen Button kann die Antwort geprüft werden.
- Je nach Richtigkeit erscheint die Nachricht „Falsche Antwort“ oder „Richtige Antwort“.

### 🌟 Zusatz: Neuer Hund

Erstelle ein Formular, um einen Hund mit Name, Alter und Rasse anzulegen. Bei einem Klick auf einen Button soll dazu ein passendes JSON in der Konsole angezeigt werden, z. B.:

```json
{
  "name": "Lilly",
  "age": 2,
  "breed": "Spaniel"
}
```

- Achte darauf, dass `age` eine Zahl ist und kein String (`Number(...)`).
- Im Anschluss soll sich das Formular von allein leeren.
- Tipp: `JSON.stringify(objekt, null, 2)` gibt ein Objekt formatiert als JSON aus.

## App-Dev

### #1 Start

- GitLab-Projekt klonen
- Eigenen Branch ab Tag `#1-Start` erstellen:

    ```bash
    git checkout -b <name>-weather '#1-Start'
    ```

    > Tag-Namen immer in Anführungszeichen setzen – sonst wertet die Shell alles ab `#` als Kommentar.

- App starten

**Wenn du später nicht mehr weiterkommst:** Committe zuerst deinen Stand (oder `git stash`) und starte dann einen neuen Branch ab dem nächsten Checkpoint, z. B.:

```bash
git checkout -b <name>-weather-2 '#3-Custom-Hooks'
```

### #2 Data-Model

- Welche Daten werden für die Wetteranzeige benötigt?
- Erstelle eine kurze Liste.
- Erstelle ein geeignetes Interface `WeatherData`.

#### 🌟 Zusatz

- Welche weiteren Daten könnte man anzeigen lassen?
- Wie könnte man das Interface `WeatherData` entsprechend erweitern?

### #3 Custom-Hooks

- Erstelle einen Hook `useWeatherData`, der `WeatherData` zurückgibt.
- Gib statisch Mock-Daten zurück.
- Nutze den Hook in der Index-Datei und zeige die Temperatur und die Stadt an.

#### 🌟 Zusatz

- Zeige zusätzliche Daten an (s. Zusatz #2).

### #4 Icon-Enums

- Zeige zusätzlich ein Wetter-Icon und den Wochentag an.
- Blende den Screen-Header aus.

#### 🌟 Zusatz

- Binde ein weiteres Icon ein, das anzeigt, dass es sich um den aktuellen Standort handelt.
- Das Icon soll nur angezeigt werden, wenn die Prop `isCurrentLocation` `true` ist.

### #5 Styling

- Erstelle eine separate Styles-Datei.
- Nutze Views, sodass die Hauptwetterdaten die Hälfte des Screens einnehmen.
- Style die Elemente, sodass sie stimmig aussehen.
    - Das Ergebnis muss sich nicht 1:1 an die Referenz halten.

### #6 Forecasts

- Zeige Informationen zu den kommenden Tagen im unteren Bildschirmbereich der App an.
- Nutze sinnvoll `ScrollView` und Komponenten (denk an den [`key`](#listen-und-key) bei Listen).
- Style die Elemente, sodass sie zum Rest der Anwendung passen.

### #7 Responsive

- Teste im Browser verschiedene Gerätegrößen (Entwicklertools → Geräte-Symbolleiste).
- Passe dein Styling so an, dass deine App auf den gängigsten Geräten gut angezeigt wird.

#### 🌟 Zusatz

- Teste mehrere Methoden und erkläre Unterschiede, Vor- und Nachteile.
- Gibt es Bibliotheken, die einen dabei unterstützen können?

### #8 API-Data

- Schreibe `useWeatherData` so um, dass aktuelle Daten zurückgegeben werden.
- Nutze dafür die [Wetter-API von Open-Meteo](https://open-meteo.com/en/docs).
    - Die Wettercodes (`weather_code`) folgen dem WMO-Standard – passend zu den Icons aus #4.

#### 🌟 Zusatz

- Können noch zusätzliche Daten aus der API gezogen und angezeigt werden? (s. Zusatz #2 und #3)

### #9 Location

- Nutze zum Abfragen der Wetterdaten den aktuellen Standort des Geräts.
- Nutze dafür `expo-location`.
    - Frage zuerst die Berechtigung ab: `Location.requestForegroundPermissionsAsync()`
    - Im Browser funktioniert die Standortabfrage nur über `localhost` oder HTTPS.

#### 🌟 Zusatz

- Zeige eine Fehlermeldung auf dem Screen an, wenn die Berechtigung verweigert wird.

### #10 Screens

- Erstelle einen weiteren Screen `Settings`.
- Lass auf diesem Screen den Header anzeigen.
- Mache den Settings-Screen über einen Button erreichbar.

#### 🌟 Zusatz

- Finde heraus, wie man auch per Wischgeste (Swipe) zum Settings-Screen navigieren kann.

### #11 Async-Storage

- Erstelle einen Hook `useSettings`.
- Der Hook gibt zurück:
    - die aktuellen Settings,
    - eine Funktion zum Ändern der aktuellen Settings.
- Nutze den Async-Storage zum Speichern der Settings.
    - Installation: `npx expo install @react-native-async-storage/async-storage`
    - Async-Storage speichert nur Strings – Objekte mit `JSON.stringify` speichern und mit `JSON.parse` wieder einlesen.

Die Settings sollen beinhalten:

- zusätzliche Locations

#### 🌟 Zusatz

- Was könnten die Settings außerdem beinhalten? (Theme, Sprache, …)

### #12 Geo-Search

- Lass die zusätzlichen Locations auf dem Settings-Screen anzeigen.
- Füge ein Suchfeld hinzu.
    - Suche per API nach Städten – z. B. mit der [Geocoding-API von Open-Meteo](https://open-meteo.com/en/docs/geocoding-api).
    - Die ausgewählte Stadt wird den Settings als zusätzliche Location hinzugefügt.

#### 🌟 Zusatz

- Prüfe, wie du die zusätzlichen Locations auf dem Wetter-Screen anzeigen kannst.

---

## Hilfestellungen TypeScript

> Alle Beispiele sind mit den Standardeinstellungen von `npx tsc --init` (Option `strict` ist aktiv) geprüft.

### Typen

Folgende Typen sollte man für die Arbeit mit TypeScript kennen:

```ts
let userName: string = "John";
let age: number = 30;
let hours: number = 2.5; // number kann ganze Zahlen und Kommazahlen enthalten
let isActive: boolean = true;
let something: any = "anything";
let somethingUnknown: unknown = "don't know";
```

Oft muss man den Typ gar nicht angeben, weil TypeScript ihn selbst erkennt (*Type Inference*):

```ts
let wind = 12;   // TypeScript erkennt: number
// wind = "stark"; // Fehler: string ist nicht number
```

Wenn eine Variable zur Laufzeit verschiedene Typen annehmen kann, werden diese mit einem senkrechten Strich (`|`) verknüpft (*Union Type*):

```ts
let nameOrAge: string | number = "John";
nameOrAge = 10;      // ist okay
// nameOrAge = true; // ist nicht okay
```

#### null vs. undefined

In TypeScript gibt es zwei Werte, die anzeigen, dass eine Variable leer ist.

**undefined:** Variablen ohne Wert sind automatisch `undefined`. Ebenso fehlende Objektfelder (z. B. nicht gesetzte optionale Attribute) und Funktionen ohne `return`. Es zeigt also an, dass (noch) kein Wert gesetzt wurde.

**null:** Muss explizit zugewiesen werden. Hier wurde der Wert also absichtlich auf „leer“ gesetzt – z. B. „Die Wetterdaten sind noch nicht geladen“.

> Kurz gesagt: `undefined` heißt „nicht gesetzt“ – `null` heißt „bewusst auf nichts gesetzt“.

Im Allgemeinen ist es ratsam, im Team eine einheitliche Konvention festzulegen, wie mit den beiden Werten umgegangen wird. Oft bietet es sich an, mit `undefined` zu arbeiten, da es standardmäßig gesetzt wird, und `null` nur in ausdrücklichen Fällen zu nutzen, z. B. im Zusammenhang mit einer Datenbank oder einem bewusst leeren Zustand.

Zum Absichern gibt es zwei Operatoren:

```ts
function getCityName(city: { name: string } | null): string {
  return city?.name ?? "Unbekannt"; // ?. bricht bei null/undefined ab, ?? liefert einen Ersatzwert
}

getCityName(null);              // "Unbekannt"
getCityName({ name: "Köln" });  // "Köln"
```

#### any vs. unknown

Am Anfang kann der Unterschied zwischen `unknown` und `any` unklar sein.
Mit einer `any`-Variable kann alles gemacht werden. Typprüfungen finden hier nicht statt – so können schnell unvorhergesehene Fehler auftreten. `unknown` lässt zwar ebenfalls jede Zuweisung zu, aber ohne vorherige Prüfung kann mit der Variable nichts Typspezifisches gemacht werden. Allgemein gilt: Wenn der Typ bekannt ist, sollte er auch genutzt werden. `any` sollte möglichst vermieden werden.

```ts
let vAny: any = 10;         // Einer any-Variable kann man alles zuweisen
let vUnknown: unknown = 10; // Einer unknown-Variable ebenfalls

let s1: string = vAny;        // any lässt sich allem zuweisen – keine Prüfung!
// let s2: string = vUnknown; // Fehler: unknown lässt sich nicht einfach zuweisen

if (typeof vUnknown === "string") {
  let s2: string = vUnknown;  // Okay: Nach der Prüfung weiß TypeScript, dass es ein string ist
}

// vAny.method();     // Kein Fehler beim Übersetzen – stürzt aber zur Laufzeit ab
// vUnknown.method(); // Fehler: Über die Variable ist nichts bekannt
```

### Interface

Ein Interface beschreibt die Struktur eines Objekts (Feldnamen + Typen). Ein Interface sieht wie folgt aus:

```ts
interface House {
  rented: boolean;
  address: string;
  buildYear?: number; // Fragezeichen => optional
  occupants: string[];
}
```

Wird ein Attribut als optional deklariert, kann es beim Erstellen des Objekts weggelassen werden und ist beim Zugriff `undefined`.

Beim Erstellen von Objekten kann der Typ wie folgt angegeben werden:

```ts
const myHouse: House = {
  rented: true,
  address: "Baumstraße 1",
  buildYear: 1996, // kann weggelassen werden
  occupants: ["ich", "mein Hund"],
};
```

Interfaces können – wie in Java – von anderen Interfaces erben.
Wir können beispielsweise `House` um ein Attribut für die Etage erweitern und erhalten so `Apartment`:

```ts
interface Apartment extends House {
  floor: number;
}
```

> **Namenskonvention:** In vielen Java- und C#-Projekten beginnen Interfaces mit `I` (z. B. `IHouse`). In TypeScript ist das unüblich – wir verwenden im Kurs Namen ohne `I` (z. B. `WeatherData`).

### Funktionen

Funktionen können in TypeScript wie folgt deklariert werden:

```ts
function getOccupantCount(house: House): number {
  return house.occupants.length;
}
```

Der Rückgabetyp wird hinter den Parametern angegeben. In diesem Fall wird eine `number` zurückgegeben.

Kürzer geht es mit einer **Pfeilfunktion** (*Arrow Function*), die man in einer Variable speichert:

```ts
const double = (n: number): number => n * 2;
```

### Import / Export (Dateiauslagerung)

Um eine Funktion in einer anderen Datei nutzen zu können, muss sie exportiert und in der Datei, in der sie genutzt werden soll, importiert werden:

```ts
// Datei: src/house-utils.ts
export function getOccupantCount(house: House): number {
  return house.occupants.length;
}

// Datei: src/index.ts
import { getOccupantCount } from "./house-utils.js"; // Endung .js, obwohl die Datei .ts heißt!
```

> Im TypeScript-Projekt aus 1.05 muss der Import auf `.js` enden. In der Expo-App (ab 1.07) lässt man die Endung dagegen weg.

### Template-Strings

Mit Backticks (`` ` ``) lassen sich Variablen direkt in Texte einbauen:

```ts
const label = `${myHouse.address} hat ${getOccupantCount(myHouse)} Bewohner`;
```

### Array-Funktionen

#### map()

Die Funktion `map` durchläuft ein Array und wandelt jedes Element einzeln um. Das Ergebnis ist ein neues Array mit den umgewandelten Elementen. Das ursprüngliche Array bleibt dabei unverändert.

```ts
const houses: House[] = [houseA, houseB]; // Deklaration von houseA und houseB ausgelassen

const occupantCounts = houses.map((house) => getOccupantCount(house));
// ODER noch kürzer:
// const occupantCounts = houses.map(getOccupantCount);

// occupantCounts = [2, 3]
// houses = [houseA, houseB]
```

#### reduce()

Die Methode `reduce` fasst ein Array zu einem einzelnen Wert zusammen. So kann z. B. die Summe berechnet werden:

```ts
const someNumbers: number[] = [11, 89, 23, 7, 98];
const baseValue = 0;
const sumFunc = (result: number, num: number): number => {
  return result + num;
};
const sum: number = someNumbers.reduce(sumFunc, baseValue); // 228
```

Die Variable `result` startet mit dem `baseValue`. Die übergebene Funktion `sumFunc` wird für jede Zahl aufgerufen; ihr Rückgabewert wird zum neuen `result`. Am Ende liefert `reduce` den Rückgabewert des letzten Funktionsaufrufs.

#### filter()

Die Methode `filter` eignet sich gut, um bestimmte Elemente eines Arrays herauszusuchen:

```ts
const houses: House[] = [
  {
    rented: true,
    address: "Baumstraße 1",
    buildYear: 1996,
    occupants: ["ich", "mein Hund"],
  },
];

// buildYear ist optional – daher erst prüfen, ob es gesetzt ist
const oldHouses = houses.filter(
  (house) => house.buildYear !== undefined && house.buildYear < 1980
);
```

#### sort() und slice()

`sort` sortiert ein Array, `slice` schneidet einen Teil heraus. Da `sort` das Original-Array verändert, legt man vorher mit `[...array]` eine Kopie an:

```ts
const top3 = [...someNumbers].sort((a, b) => b - a).slice(0, 3); // [98, 89, 23]
```

> Beim Zugriff per Index (z. B. `top3[0]`) meldet TypeScript, dass der Wert `undefined` sein könnte – das Array könnte ja leer sein. Prüfe das vorher oder nutze `??` für einen Ersatzwert.

### Tupel

Ein Tupel ist ein Array mit fester Länge und festen Typen je Position:

```ts
const coords: [number, number] = [51.2, 6.8];
const [lat, lon] = coords; // Werte direkt in Variablen „auspacken“
```

### Spread-Operator

Mit `...` lassen sich alle Felder eines Objekts in ein neues Objekt kopieren und dabei ergänzen:

```ts
const houseWithId = {
  ...myHouse,
  id: crypto.randomUUID(),
  createdAt: new Date(),
};
```

---

## Hilfestellungen React

### Listen und `key`

Mit `map` lassen sich aus einem Array mehrere Komponenten erzeugen. Jedes Element braucht dabei eine eindeutige Prop `key`, damit React die Elemente unterscheiden kann (sonst erscheint eine Warnung in der Konsole):

```tsx
const dogs: DogProfile[] = [/* … */];

return (
  <View>
    {dogs.map((dog) => (
      <DogProfile key={dog.name} dog={dog} />
    ))}
  </View>
);
```

> Der `key` muss nur unter den Geschwistern eindeutig sein. Am besten eignet sich eine ID aus den Daten.

### Props mit Standardwerten

Props kann man direkt in der Parameterliste „auspacken“ (*Destructuring*) und dabei Standardwerte vergeben:

```tsx
interface DogProfileProps {
  dog: DogProfile;
  showAge?: boolean;
}

export function DogProfile({ dog, showAge = true }: DogProfileProps) {
  return <Text>{dog.name}{showAge ? ` (${dog.age})` : ""}</Text>;
}
```

### Funktionale State-Updates

Hängt der neue State vom alten ab, übergibt man `setCount` eine Funktion. Sie bekommt immer den **aktuellen** Wert – wichtig vor allem in Timern:

```tsx
setCount(count + 1);       // nutzt den Wert vom letzten Rendern – in Timern oft veraltet
setCount((c) => c + 1);    // nutzt immer den aktuellen Wert
```

### Timer im useEffect

Timer (`setTimeout`, `setInterval`) startet man in einem `useEffect`. Die zurückgegebene Funktion (*Cleanup*) räumt den Timer wieder auf, wenn die Komponente verschwindet oder der Effekt neu läuft:

```tsx
useEffect(() => {
  const id = setInterval(() => {
    setCount((c) => c + 1);
  }, 1000);

  return () => clearInterval(id); // Cleanup
}, []);
```

### Eingabefelder (TextInput)

Ein `TextInput` liefert seinen Inhalt immer als **String**. Über `value` und `onChangeText` wird er mit einem State verbunden – so lässt er sich auch wieder leeren:

```tsx
const [age, setAge] = useState("");

<TextInput value={age} onChangeText={setAge} keyboardType="numeric" />

const ageAsNumber = Number(age); // "2" → 2
setAge("");                      // Feld leeren
```
