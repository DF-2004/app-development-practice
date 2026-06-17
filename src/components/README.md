# Verzeichnis für React-Komponenten

## Was ist eine React-Komponente?

Eine React-Komponente ist ein wiederverwendbarer Baustein für die Benutzeroberfläche.
Komponenten kapseln Darstellung und Logik und können beliebig oft innerhalb einer Anwendung verwendet werden.
Standardmäßig werden heutzutage nur noch funktionsbasierte Komponenten genutzt.

## Wie erstelle ich eine eigene Komponente?

1. Lege eine Datei an
    * Naming: PascalCase z.B. `UserCard.tsx`
2. Erstelle eine Funktion innerhalb der Datei und exportiere diese
3. Importiere und nutze die Komponente in einer anderen React-Komponente

Beispiel: **UserCard.tsx**

```typescript jsx
export function UserCard() {
    return (
        <div>
            <h2>Hallo User</h2>
        </div>
    );
}
```

**MyComponent.tsx**
```typescript jsx
import { UserCard } from '../components/UserCard';

function MyComponent() {
    return (
        <div>
            <UserCard />
        </div>
    );
}
```

## Props verwenden

Props ermöglichen es, Daten an eine Komponente zu übergeben.

Beispiel: **UserCard.tsx**

```typescript jsx
type UserCardProps = {
    name: string;
};

export function UserCard({ name }: UserCardProps) {
    return (
        <div>
            <h2>Hallo {name}</h2>
        </div>
    );
}
```

Verwendung: **MyComponent.tsx**

```typescript jsx
import { UserCard } from '../components/UserCard';

function MyComponent() {
    return (
        <div>
            <UserCard name="Testnutzer" />
        </div>
    );
}
```


